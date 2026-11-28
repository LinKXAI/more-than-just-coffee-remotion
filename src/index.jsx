import React from 'react';
import {AbsoluteFill, Audio, Composition, Easing, Img, OffthreadVideo, Sequence, interpolate, registerRoot, staticFile, useCurrentFrame} from 'remotion';

const asset = name => staticFile('assets/' + name);
const ease = Easing.bezier(.16,.76,.26,1);
const slide = (f,a,b,from,to) => interpolate(f,[a,b],[from,to],{easing:ease,extrapolateLeft:'clamp',extrapolateRight:'clamp'});
const box = (left,top,width,height) => ({position:'absolute',left,top,width,height});
const shadow = 'drop-shadow(20px 30px 15px rgba(17,25,21,.38))';

function Picture({name,x,y,w,h,style}) {
  return <Img src={asset(name)} style={{...box(x,y,w,h),...style}}/>;
}

function Type({text,x,y,size,at,serif=false,bold=false,angle=0,style}) {
  const f=useCurrentFrame()-5;
  const p=slide(f,at,at+9,0,1);
  return <div style={{...box(x,y,'max-content','auto'),fontFamily:serif?'Georgia, Times New Roman, serif':'Arial, sans-serif',fontStyle:'italic',fontWeight:bold?600:400,fontSize:size,letterSpacing:serif?0:-size*.035,lineHeight:1,whiteSpace:'pre',color:'#1d2822',opacity:p,transform:'translateY('+((1-p)*16)+'px) rotate('+angle+'deg)',...style}}>{text}</div>;
}

function Ribbon({f,at,path}) {
  const value=slide(f,at,at+25,0,1);
  return <svg width="720" height="1280" style={{position:'absolute',inset:0}}><path d={path} stroke="#006837" fill="none" strokeWidth="70" pathLength="1" strokeDasharray="1 1" strokeDashoffset={1-value}/></svg>;
}

function Flower({x,y,rotation}) {
  return <svg viewBox="-240 -240 480 480" style={{...box(x-240,y-240,480,480),transform:'rotate('+rotation+'deg)',filter:'blur(3px) drop-shadow(0 12px 16px #39413866)'}}>
    {[0,60,120,180,240,300].map(d=><path key={d} transform={'rotate('+d+')'} d="M-9 6 Q-44 -192 -25 -220 Q-6 -244 17 -220 Q43 -192 9 6Z" fill="#1c1d1b"/>)}</svg>;
}

function Intro({f}) {
  const p=slide(f,0,24,0,1);
  return <>
    <Ribbon f={f} at={20} path="M-40 398 C175 724 380 533 770 868"/>
    <Picture name="signature.png" x={44} y={10} w={216} h={118} style={{opacity:p}}/>
    {[[645,-125,43],[-65,1135,66]].map(([x,y,r])=><Picture key={x} name="cup.png" x={x} y={y} w={138} h={248} style={{opacity:p,transform:'rotate('+r+'deg)',filter:shadow}}/>)}
    <Picture name="cup.png" x={259-(1-p)*138} y={478+(1-p)*335} w={176} h={326} style={{opacity:p,transform:'rotate(-5deg)',filter:shadow}}/>
    <Type text="This is how" x={376} y={325} size={44} at={3}/>
    <Type text="Starbucks" x={254} y={363} size={78} at={9} serif bold/>
    <Type text="built a" x={175} y={818} size={44} at={25}/>
    <Type text="lifestyle" x={235} y={864} size={78} at={31} serif bold/>
  </>;
}

function Drinks({f}) {
  const p=slide(f,60,72,.75,1);
  return <AbsoluteFill style={{opacity:slide(f,60,67,0,1),transform:'translateY('+slide(f,92,105,0,-1270)+'px)'}}>
    <Flower x={735} y={10} rotation={slide(f,61,90,12,20)}/><Flower x={-30} y={1230} rotation={37}/>
    <Type text="More than" x={257} y={388} size={47} at={62}/>
    <svg width="720" height="1280" style={{position:'absolute'}}><circle cx="356" cy="650" r="202" stroke="#27352b" strokeWidth="3" fill="none" strokeDasharray="9 8" style={{clipPath:'inset(0 0 '+slide(f,61,77,75,0)+'% 0)'}}/></svg>
    <Picture name="drinks.png" x={220} y={476} w={278} h={350} style={{filter:shadow,transform:'scale('+p+')'}}/>
    <Type text="just coffee" x={219} y={856} size={62} at={70} serif bold/>
  </AbsoluteFill>;
}

function FilmCard({f,name,x,y,w,h,first,length}) {
  const index=Math.max(0,Math.min(length-1,f-first));
  return <div style={{...box(x,y,w,h),borderRadius:32,overflow:'hidden',background:'#273830',boxShadow:'18px 27px 26px #16251e61'}}>
    {name==='store.jpg'?<Img src={asset(name)} style={{width:'100%',height:'100%'}}/>:
    <Sequence from={f+5-index} layout="none"><OffthreadVideo muted src={asset(name)} style={{width:'100%',height:'100%',objectFit:'cover'}}/></Sequence>}
  </div>;
}

function Store({f}) {
  const y=slide(f,97,120,1140,0)+slide(f,161,178,0,-1260);
  return <AbsoluteFill style={{transform:'translateY('+y+'px)'}}>
    <Flower x={-16} y={-32} rotation={slide(f,99,160,2,23)}/><Flower x={735} y={1292} rotation={15}/>
    <Ribbon f={f} at={107} path="M760 326 C510 417 235 976 -28 1033"/>
    <FilmCard f={f} name="store.jpg" x={131} y={363} w={472} h={715}/>
    <Type text="They focused on experience" x={87} y={308} size={42} at={106}/>
  </AbsoluteFill>;
}

function Lifestyle({f}) {
  const y=slide(f,165,191,1200,0);
  const shot=f<200?['commute.mp4','Morning routines',175,23]:f<237?['cafe.mp4','cozy cafés',200,36]:['work.mp4','work sessions',237,25];
  return <AbsoluteFill style={{transform:'translateY('+y+'px) scale('+slide(f,260,267,1,1.035)+')',filter:'blur('+slide(f,262,268,0,5)+'px)'}}>
    <Flower x={740} y={-26} rotation={slide(f,174,260,12,36)}/>
    <Ribbon f={f} at={189} path="M-48 235 C157 598 513 597 768 1110"/>
    <FilmCard f={f} name={shot[0]} x={98} y={253} w={524} h={775} first={shot[2]} length={shot[3]}/>
    <Type text={shot[1]} x={0} y={165} at={f<200?177:shot[2]-3} size={58} style={{width:720,textAlign:'center'}}/>
    <div style={{...box(98,253,524,775),borderRadius:32,background:'#fff9d0',opacity:Math.max(0,1-Math.abs(f-199)/2)*.96}}/>
  </AbsoluteFill>;
}

function Ending({f}) {
  const zoom=slide(f,294,302,0,1);
  return <>
    <Flower x={736} y={-37} rotation={slide(f,270,360,28,47)}/>
    <Picture name="cup.png" x={257-558*zoom} y={465-278*zoom} w={195+358*zoom} h={353+581*zoom} style={{filter:shadow}}/>
    {f<298?<AbsoluteFill style={{opacity:1-zoom}}>
      <Type text="It wasn’t" x={250} y={341} size={53} at={268}/>
      <Type text="about" x={227} y={858} size={48} at={282}/>
      <Type text="coffee" x={260} y={886} size={106} serif bold at={285}/>
    </AbsoluteFill>:<>
      <Type text="It was" x={320} y={380} size={77} at={300}/>
      <Type text="about" x={378} y={443} size={92} at={305}/>
      <Type text="the" x={352} y={550} size={51} serif at={310}/>
      <Type text="feeling" x={274} y={558} size={139} serif bold at={313} style={{scale:'.78 1',transformOrigin:'left center'}}/>
    </>}
  </>;
}

function Coffee() {
  // The source's first video sample starts five frames after the AAC track.
  const f=Math.max(0,useCurrentFrame()-5);
  const zoom=slide(f,294,302,1,1.92);
  return <AbsoluteFill style={{background:'#d7e4da',overflow:'hidden'}}>
    <Picture name="paper.jpg" x={0} y={0} w={720} h={1280} style={{transform:'translateX('+slide(f,294,302,0,-275)+'px) scale('+zoom+')'}}/>
    {f>=97&&f<270&&<Picture name="plain.jpg" x={0} y={0} w={720} h={1280} style={{opacity:Math.min(slide(f,97,108,0,1),slide(f,265,270,1,0))}}/>}
    {f<65&&<AbsoluteFill style={{opacity:slide(f,59,65,1,0)}}><Intro f={f}/></AbsoluteFill>}
    {f>=60&&f<106&&<Drinks f={f}/>}
    {f>=96&&f<179&&<Store f={f}/>}
    {f>=165&&f<269&&<AbsoluteFill style={{opacity:slide(f,265,269,1,0)}}><Lifestyle f={f}/></AbsoluteFill>}
    {f>=266&&<AbsoluteFill style={{opacity:slide(f,266,271,0,1)}}><Ending f={f}/></AbsoluteFill>}
    <Audio src={asset('sound.m4a')}/>
  </AbsoluteFill>;
}

registerRoot(()=> <Composition id="Coffee" component={Coffee} width={720} height={1280} fps={30} durationInFrames={366}/>);
