# 刘嘉伟 · 作品集

交互媒体 · Python / Unity / IDEA 开发 · 动态视觉

2026 届本科毕业生，方向为交互媒体与游戏开发。  
9 个完整项目：在线斗地主平台、桌面虚拟角色「六嘉」、智慧旅游应急平台、Unity 3D 跑酷、AE 动画短片《独钓寒江》、智能 AI 问答系统、AI 网页内容摘要、海克斯棋「女王蜂」、TouchDesigner 装置「灵境·器蕴」。

> 正在寻找 2026 届校招 / 实习机会 · 成都，可远程  
> 联系：1755278744@qq.com · 微信：19934500039

---

## 页面整页预览

> 截图占位：把整页截图保存为 `assets/preview-full.png`，放在下面。

![页面整页预览](assets/preview-full.png)

---

## 界面设计与视觉系统

整页使用原生 HTML / CSS / JS 实现，视觉风格是「深色科技 + 霓虹描边 + 环境动效」。以下列出页面上实际呈现的界面设计元素。

### 1. 色彩与材质系统

| 变量 | 值 | 用途 |
|---|---|---|
| `--bg` | `#0a0c11` | 最底层深色背景 |
| `--surface` | `#12161f` | 卡片与输入区底色 |
| `--surface-2` | `#181d29` | 悬停态底色 |
| `--border` | `#222a38` | 常规描边 |
| `--border-glow` | `rgba(122,162,255,0.45)` | 悬停发光描边 |
| `--text` | `#e8ecf2` | 主文字 |
| `--muted` | `#8b95a7` | 次要文字 |
| `--accent` | `#7aa2ff` | 主强调色（蓝） |
| `--accent-2` | `#8c64ff` | 次强调色（紫） |
| `--accent-3` | `#4ee0c0` | 点缀色（青） |

三种强调色形成蓝 → 紫 → 青的渐变体系，用于描边、进度条、标题、徽章与粒子。

### 2. 全局环境层

- **背景网格**：44px 网格底纹，`gridDrift` 关键帧让背景位置缓慢平移（24s 循环）。
- **鼠标光斑**：`body::after` 的径向渐变随 `--mx / --my` 跟随鼠标，叠加 SVG 噪点纹理（opacity 0.035）。
- **顶部流动扫描线**：`body::before` 的 2px 渐变条，`scanLine` 6s 循环从左到右扫过。
- **全页粒子画布**：`#bgCanvas` 固定定位铺满视口，`z-index: -1`，按面积计算粒子密度（`DENSITY = 0.00011`，上限 260），鼠标避让、标签页隐藏时暂停。
- **滚动进度轨**：左侧 2px 固定竖条，`#scrollRailFill` 高度随滚动比例变化，渐变蓝→青→紫并带发光。

### 3. Hero 区界面

- **粒子画布**：`#heroCanvas` 铺满 Hero 区域，`opacity: 0.55`，粒子和连线随鼠标避让。
- **极光背景**：三团径向渐变（蓝、紫、椭圆顶光）叠加。
- **坐标网格**：Hero 内 80px 网格 + `mask-image` 径向渐隐，只保留顶部区域。
- **名字**：`h1` 使用 `linear-gradient(135deg, #fff, #9fb6ff)` 裁切到文字，带发光阴影与底部渐变下划线。
- **头像**：渐变描边圆环 + 两层旋转光环（`spinSlow` 24s 正向、36s 反向），`box-shadow` 双层发光。
- **求职徽章**：`badgePulse` 3s 脉冲发光。
- **锚点导航**：胶囊按钮，悬停变边框色并轻微上浮。

### 4. 卡片界面（项目 / 旅游 / AI / 其他作品共用）

- **渐变描边**：`padding-box` + `border-box` 双层背景，模拟 1px 渐变边框。
- **悬停增强**：描边从暗蓝渐变切换为 蓝→青→紫 高亮，加三层 `box-shadow`（投影 + 1px 内描边 + 40px 外发光）。
- **四角刻度角标**：`::after` 用 8 段 `linear-gradient` 画出四角 10px 的 L 形刻度，悬停时 `opacity` 从 0.25 升到 0.85。
- **顶部高光线**：`::before` 顶部 1px 渐变线 + 鼠标跟随的局部高光（`--x / --y`）。
- **3D 倾斜**：鼠标移动时 `rotateX / rotateY` 最大 ±2.2°，离开复位。
- **媒体扫描线**：视频悬停时 `::after` 的纵向渐变从 `-100%` 滑到 `200%`。

### 5. 标题与编号系统

- **section 标题**：渐变文字（白 → 浅蓝 → 紫）+ 左侧 4px 发光竖条。
- **编号徽章**：等宽字体 `ABOUT · 01` / `CORE · 02` 等，青色描边 + 发光。
- **当前区块高亮**：滚动到某区块时 `.is-active` 触发编号描边变亮、标题竖条 `box-shadow` 变青（`IntersectionObserver` 之外的滚动监听实现）。
- **标题下分割线**：1px 边框 + 左端 120px 渐变高亮条。

### 6. 数据与技能界面

- **数字事实卡**：渐变描边 + 顶部高光线，数字等宽字体带 `text-shadow` 发光，入场时 `IntersectionObserver` 触发 0 → 目标值计数动画（900ms，三次缓动）。
- **技能条**：入场时 `width` 从 0 生长到目标值（1.2s），条内 `barShine` 3.5s 循环扫光。
- **页签**：AI 问答卡片的四个胶囊页签，激活态为青→蓝渐变 + 发光。
- **学习标签**：胶囊 chip，悬停变青色描边并上浮。

### 7. 交互与可访问性

- 视频懒加载：`preload="none"`，首次指针交互才取 metadata；同一时间只播一个视频。
- `<details>` 互斥展开，避免页面被拉长。
- `prefers-reduced-motion: reduce` 时关闭全部动画与过渡。
- 响应式断点：960px（平板，单列化）与 640px（手机，隐藏 section 编号、技能条单行）。

### 8. 页面区块与锚点

| 区块 | 锚点 | 编号 | 形式 |
|---|---|---|---|
| 关于我 | `#about` | `ABOUT · 01` | 左右分栏 |
| 核心项目 | `#core` | `CORE · 02` | 斗地主、六嘉左右交错 |
| 同源延伸 | `#tourism` | `EXT · 02A` | 整行横铺 |
| 更多项目 | `#more` | `MORE · 03` | 跑酷、独钓寒江上下交错 |
| AI 工具 | `#ai-tools` | `AI · 03B` | 两列并排 |
| 其他作品 | `#others` | `OTHER · 04` | 海克斯棋 + 灵境四角图 |
| 当前在学 | `#learning` | `NOW · 05` | 横向标签条 |
| 技能 | `#skills` | `STACK · 06` | 左右两栏 |

---

## 关于我

我是刘嘉伟，2026 届本科毕业生，方向是交互媒体与游戏开发。过去两年里我独立完成了在线斗地主平台、桌面虚拟角色「六嘉」、Unity 3D 跑酷、AE 动画短片《独钓寒江》，也做过海克斯棋 AI 对弈、TouchDesigner 手势交互装置，以及一个 AI 出题相关系统外加多级旅游管理系统。

我的习惯是**把东西做完再优化**：先跑通完整闭环，再回头补状态同步、异常处理和交互细节。我偏好原生技术栈（FastAPI、Pygame、Dev C++、原生 JS），因为我想清楚每一层在做什么。

目前在补 Unity 的物理与关卡设计，同时整理每个项目的技术文档，目标是面试时能把每一个决策讲清楚，而不是只说“用了什么框架”。

| 数字 | 含义 |
|---|---|
| 9 | 完整项目 |
| 3 | 技术栈方向 |
| 4 | TouchDesigner 文物 |
| 72h | 桌宠连续运行测试 |

---

## 核心项目

### 在线斗地主（二打一）博弈平台

`B/S 架构 · 在线博弈`  
**技术栈**：FastAPI · WebSocket · MySQL · 原生 HTML/CSS/JS

![斗地主封面](assets/ddz-cover.webp)

<video controls poster="assets/ddz-cover.webp" preload="none" width="100%">
  <source src="assets/ddz-demo.mp4" type="video/mp4">
</video>

> 演示视频 · 完整对局闭环（注册 → 匹配 → 叫地主 → 出牌 → 结算）

**简介**：基于 B/S 架构的在线斗地主平台。服务端采用 FastAPI 提供 HTTP 与 WebSocket 服务，MySQL 存储用户与对局数据，前端使用原生 HTML/CSS/JavaScript 构建，浏览器接入即可完成注册登录、匹配开局、叫地主、出牌、胜负结算与积分更新的完整闭环。

| 问题 | 我的决策 | 结果 | 迭代 |
|---|---|---|---|
| 三人对局客户端作弊风险高，断线后状态易丢失。 | 牌型校验与回合控制全部在服务端完成，房间状态持久化到 MySQL。 | 稳定完成三人对局，积分守恒正确，前后端状态同步一致。 | 补断线认输结算与房间连局，减少重开成本。 |

**技术细节与功能清单**

- 统一发牌与个性化手牌展示
- 牌型合法性判断与服务端权威回合控制
- 断线认输结算、房间持久化连局
- 历史战绩查询、头像上传、出牌偏好设置
- WebSocket 实时状态推送，回合切换延迟低于 100ms

---

### 桌面虚拟角色系统「六嘉」

`桌面应用 · 虚拟角色`  
**技术栈**：Python · Pygame · Tkinter · 大语言模型对话

![六嘉封面](assets/liujia-cover.webp)

<video controls poster="assets/liujia-cover.webp" preload="none" width="100%">
  <source src="assets/liujia-demo.mp4" type="video/mp4">
</video>

> 演示视频 · 桌面悬浮、动画状态切换与流式对话

**简介**：基于 Python 的桌面虚拟角色系统。以 Pygame 作为主渲染引擎，结合 Tkinter 实现独立悬浮窗口，构建了一个能够播放 AIGC 动画、响应鼠标交互、调用本地/云端大语言模型进行对话的桌面陪伴精灵。

| 问题 | 我的决策 | 结果 | 迭代 |
|---|---|---|---|
| 桌面角色要在不打扰用户的前提下表达状态，并保持低占用。 | Pygame 状态机管理 6 套动画，Tkinter 透明置顶，四模块解耦。 | 连续运行 72 小时无崩溃，CPU 占用低于 5%。 | 加入时间感知问候与流式对话输出，降低等待感。 |

**技术细节与功能清单**

- 多套动画状态机：待机、挥手、拖动、点头、思考、惊喜
- 时间感知问候与身体部位点击反馈
- 流式对话输出、拖动跟随
- 模块化设计：窗口管理、动画控制、对话管理、交互管理解耦

---

## 同源延伸

### 智慧旅游应急平台

`IDEA · Java Web · 3 级权限`  
**技术栈**：Java · Spring Boot · MyBatis · Thymeleaf · MySQL · B/S 架构

| 系统界面 · 登录与注册管理 | 系统界面 · 主信息与操作界面 |
|---|---|
| ![旅游界面一](assets/lvyou.webp) | ![旅游界面二](assets/lvyou2.webp) |

**简介**：面向课程《J2EE 框架与开发技术》独立完成的 B/S 架构 Web 系统，覆盖游客、管理员、超级管理员三级权限，包含线路管理、订单管理、用户管理、应急信息发布与数据统计的完整前后端闭环。按“引言 → 项目概述 → 功能需求 → 数据库设计 → 模块设计 → 实现与测试 → 界面设计 → 开发成果”的完整生命周期推进。

| 问题 | 我的决策 | 结果 | 文档 |
|---|---|---|---|
| 旅游业务涉及多角色、多表关联，且需要应急信息快速触达。 | 三级角色权限隔离菜单与接口；MyBatis 映射多表关联；Thymeleaf 服务端渲染降低前端复杂度。 | 完成线路 / 订单 / 用户 / 应急信息 / 统计五大模块，前后端联调通过。 | 配套实验报告：E-R 图、UML 类图、数据库物理设计、界面截图与测试记录。 |

**技术细节与功能清单**

- 三级角色权限：游客 / 管理员 / 超级管理员，菜单与接口双重隔离
- 线路管理、订单管理、用户管理、应急信息发布、数据统计五大模块
- Spring Boot + MyBatis + Thymeleaf 服务端渲染，MySQL 多表关联
- E-R 图、UML 类图、数据库物理设计与测试记录完整配套

---

## 更多项目

### 3D 跑酷游戏

`Unity · 3D 游戏`  
**技术栈**：Unity · C# · 物理碰撞 · 关卡逻辑

![跑酷封面](assets/parkour-cover.webp)

<video controls poster="assets/parkour-cover.webp" preload="none" width="100%">
  <source src="assets/parkour-demo.mp4" type="video/mp4">
</video>

> 演示视频 · 自动前进、变道与攻击碰撞

**简介**：角色自动前进、左右变道、跳跃与攻击碰撞判定。

- 角色控制与输入响应
- 攻击碰撞检测与特效表现
- 关卡场景搭建与节奏设计

---

### 《独钓寒江》

`AE 动画短片`  
**技术栈**：Adobe After Effects · 动态视觉

![独钓寒江封面](assets/dudiao-cover.webp)

<video controls poster="assets/dudiao-cover.webp" preload="none" width="100%">
  <source src="assets/dudiao.mp4" type="video/mp4">
</video>

> 动画短片 · 时长 15s，以《江雪》为文本依据

**简介**：以柳宗元《江雪》为文本依据的 AE 动画短片作品，时长 15 秒（原 41 秒），用动态视觉呈现“独钓寒江”的意境。

- 文本意象转译为动态画面
- 镜头节奏与意境设计

---

## AI 工具

### 智能 AI 问答系统

`SpringAI · 智能问答`  
**技术栈**：Spring Boot · SpringAI · 流式输出 · 历史记录

![AI 问答系统界面](assets/ai.webp)

**简介**：提供目标检测、实时监控、智能客户、历史记录查询四个能力模块，支持普通问答与流式问答两种交互模式。

`系统首页` `智能问答` `流式问答` `历史记录`

---

### AI 网页内容摘要

`AI 应用 · 小工具`  
**技术栈**：Python · 大语言模型 API · 文本处理

![AI 网页摘要封面](assets/ai-summary-cover.webp)

<video controls poster="assets/ai-summary-cover.webp" preload="none" width="100%">
  <source src="assets/ai-summary-demo.mp4" type="video/mp4">
</video>

> 演示视频 · 网页正文提取 → 大模型摘要 → 结构化输出

**简介**：调用大语言模型 API 对网页正文进行提取与摘要生成，输出结构化摘要结果，用于快速理解长文内容。

- 网页正文提取与清洗
- 大模型 API 调用与摘要生成
- 结构化输出展示

---

## 其他作品

### 海克斯棋 — 女王蜂

`Dev C++ · 博弈 AI`  
**技术栈**：C++ · Dev C++ · 六边形棋盘 · 极小极大搜索

![海克斯棋界面](assets/hex.webp)

**简介**：基于六边形棋盘的海克斯棋（HexChess）对弈程序，以“女王蜂”为核心棋子，实现合法走法生成、极小极大搜索与评估函数，支持人机对弈。

- 六边形坐标与邻居关系建模
- 女王蜂走法生成与合法性校验
- 极小极大 + 评估函数的人机对弈

---

### 灵境·器蕴

`TouchDesigner · 手势交互`  
**技术栈**：TouchDesigner · 手势识别 · 粒子系统 · 4 件文物

**简介**：基于 TouchDesigner 的手势交互展示装置，通过手势切换展示四件文物的粒子效果，将文物形态以粒子化方式呈现，观众挥手即可切换展品。

| 青铜人立像 | 四方羊尊 |
|---|---|
| ![青铜人立像](assets/artifact-1.webp) | ![四方羊尊](assets/artifact-2.webp) |
| **司母戊鼎** | **图腾面具** |
| ![司母戊鼎](assets/artifact-3.webp) | ![图腾面具](assets/artifact-4.webp) |

---

## 当前在学

`Unity 物理与关卡设计` `C# 协程与事件系统` `TouchDesigner 粒子节点` `FastAPI 异步与鉴权` `大模型 API 结构化输出` `AE 表达式与关键帧优化`

---

## 技能与工具

| 技能 | 熟练度 | 进度 |
|---|---|---|
| Python | 日常使用 | `█████████░` 90% |
| FastAPI / WebSocket | 项目级 | `███████░░░` 75% |
| Pygame / Tkinter | 项目级 | `████████░░` 80% |
| C++ / Dev C++ | 项目级 | `███████░░░` 70% |
| Unity / C# | 项目级 | `██████░░░░` 65% |
| TouchDesigner | 作品级 | `██████░░░░` 60% |
| Adobe After Effects | 作品级 | `███████░░░` 70% |
| MySQL | 项目级 | `██████░░░░` 65% |

---

## 素材与视频说明

页面与本文引用的素材均放在 `assets/` 下：

- 图片：`avatar.jpg`、`ddz-cover.webp`、`liujia-cover.webp`、`lvyou.webp`、`lvyou2.webp`、`parkour-cover.webp`、`dudiao-cover.webp`、`ai.webp`、`ai-summary-cover.webp`、`hex.webp`、`artifact-1.webp` ～ `artifact-4.webp`
- 视频：`ddz-demo.mp4`、`liujia-demo.mp4`、`parkour-demo.mp4`、`dudiao.mp4`、`ai-summary-demo.mp4`

> GitHub README 网页端支持 `<video>` 标签播放仓库内 mp4；移动端或部分第三方客户端若无法播放，可查看对应封面图。

如需在 README 里用 GIF 替代视频（兼容性最稳），可用 ffmpeg 生成：

```bash
ffmpeg -i assets/ddz-demo.mp4 -vf "fps=12,scale=640:-1" assets/ddz-demo.gif
ffmpeg -i assets/liujia-demo.mp4 -vf "fps=12,scale=640:-1" assets/liujia-demo.gif
ffmpeg -i assets/parkour-demo.mp4 -vf "fps=12,scale=640:-1" assets/parkour-demo.gif
ffmpeg -i assets/dudiao.mp4 -vf "fps=12,scale=640:-1" assets/dudiao-demo.gif
ffmpeg -i assets/ai-summary-demo.mp4 -vf "fps=12,scale=640:-1" assets/ai-summary-demo.gif