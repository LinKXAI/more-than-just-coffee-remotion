# More than just coffee

一支 720 × 1280、30 fps 的 Remotion 动效复刻。合成名为 `Coffee`，时长 366 帧（12.20 秒）。原片音轨从 0 秒开始，首个视频采样位于第 5 帧，复刻在这段间隔保留开场底图。

## 运行

准备 Node.js 22 或更新版本、Python 3 和 FFmpeg。将此片段的原始 MP4 保存在本机，在仓库根目录运行以下命令生成本地素材，然后打开 Studio：

```sh
python -m pip install -r requirements.txt
python scripts/prepare-assets.py "/path/to/reference.mp4"
npm ci
npm start
```

Studio 中选择 **Coffee**。导出 H.264 / AAC 文件：

```sh
npm run render
```

输出为 `out/coffee.mp4`。首次运行 CLI 可能需要下载无头浏览器。若使用本机 Chrome，可以传入浏览器路径，例如 Windows：

```powershell
npm run render -- --browser-executable="C:/Program Files/Google/Chrome/Application/chrome.exe"
```

## 分镜与实现

下表以视频首个采样为第 0 帧，入场和退场区间有重叠。

| 帧 | 画面 | 实现 |
| --- | --- | --- |
| 0–64 | 纸杯向上进入中央，两角露出倾斜小杯；先读到 “This is how Starbucks”，再读到 “built a lifestyle” | 纸杯透明图层、错时显字、沿曲线展开的深绿丝带 |
| 60–105 | 三杯调饮聚拢在虚线圆环中，“More than / just coffee” 分居上下 | 裁切饮品图、圆环遮罩、边角花瓣与向上退场 |
| 96–178 | 门店外观从下方上移，绿带从照片背后穿过 | 圆角摄影卡片、投影、标题和纵向位移 |
| 165–268 | Morning routines、cozy cafés、work sessions | 三段局部摄影视频，对齐同一圆角窗口，以闪光切换通勤与咖啡馆 |
| 266–360 | “It wasn’t / about coffee” 后推近杯身，右侧逐层出现 “It was about the feeling” | 杯身与背景分别缩放、平移，四层文字错开入场 |

背景采用原片的灰绿色纸感渐晕，装饰绿带使用 #006837，正文使用 #1D2822。说明文字使用 Arial 斜体，强调词使用 Georgia 衬线斜体。字体通过系统字体栈近似，渲染效果会随系统字库变化。

## 编辑素材

`src/index.jsx` 包含五个场景组件、全局时间轴、字幕、遮罩和曲线。可以直接调整字体、颜色、位置和关键帧。`public/assets/` 由脚本在本地生成，包含从参考片提取的背景、杯子、饮品、签名、门店及生活场景局部和音轨。三杯饮品使用一张组合图近似原片的聚拢动作。项目为动效学习复刻，品牌图形、摄影和声音的权利归原权利人所有。

[MotionFace 参考片段](https://motionface.cc/?recording=56b2315a-852c-409f-9050-3de363328d94)
