# BA-045/270 智能音箱：声波环绕，灯环随节拍变化

**成片 36 秒**（864 帧，24 fps，1920×1080，6 镜）。36 秒 × 25 元 = 900 元。

先看：`07_output/smart_speaker_36s_1080p24.mp4`，再看 `08_preview/contact_all.jpg`。验收请填 `客户验收单.md`。

## 目录
| 目录 | 内容 |
|---|---|
| 01_project | `smart_speaker.blend` 主工程（6 镜 6 台动画相机，时间轴标记切换）；`build_speaker.py` 生成脚本；`render_shots.py` 分镜渲染脚本 |
| 02_assets | 资产说明（没有外部模型、贴图、HDRI） |
| 03_cache | 仿真缓存说明（没有需要解算的仿真） |
| 04_render | `S01_wake … S06_hero`，逐帧 EXR（16 位半精度，DWAA），共 864 张 |
| 05_edit | `make_edit.py`：EXR → 成片、逐镜小样、联系表 |
| 06_audio | 原创音乐 `music_120bpm.wav` 与生成脚本 `make_music.py` |
| 07_output | 成片 MP4（H.264 + AAC） |
| 08_preview | 每镜首/中/尾联系表、逐镜小样、换目录重渲的同帧核对图、拍点对照表 |
| rights | 创作与权属链说明、第三方素材清单（BOM）、授权书 |

## 版本与设置
Blender 5.2.6 LTS，Cycles（CPU，16 采样，OpenImageDenoise 降噪），AgX / Medium High Contrast。没有用 AE、PR、达芬奇，没有付费插件。

## 怎么改
- 换音乐：改材质 `LED_Emission` 里 `Beat_Level` 节点的关键帧（灯环）；`SOUND_WAVES` 集合里 4 个环的缩放/颜色关键帧（声波）。
- 旋钮：骨架 `Speaker_Rig` 的 `Dial` 骨。
- 镜头：`CAMERAS` 集合，每镜 `CAM_/RIG_/AIM_` 三件（机位、环绕、注视点）。
- 柔光：合成节点组 `Bloom_Comp`，可调强度或断开。
- 材质颜色：`Fabric_Knit`（网布）、`Trim_Anodized`（饰圈）、`Cap_SoftTouch`（顶盖）。

## 怎么复查
```
python verify.py                     # 或 blender -b -P verify.py；末行应为 RESULT: PASS
python 01_project/render_shots.py 任意空目录 72,240,396   # 重渲任意几帧和 04_render 对照
ffprobe 07_output/smart_speaker_36s_1080p24.mp4
```
`python` 指装有 `bpy==5.2.6` 的 Python；用 Blender 程序时写 `blender -b -P 脚本 -- 参数`。
