# SampleGuard 项目交接文档

> 本文档是项目的完整上下文快照，供迁移到 Claude Code 后的新会话接手使用。读完本文档即可继续开发，无需重新对齐。

## 一、项目是什么

**SampleGuard**：面向 TikTok Shop 美区卖家的 SaaS 工具，解决"寄样品给达人后石沉大海"的痛点。

**核心价值主张**：在卖家寄样品之前，用 0-100 的 Sample Score 告诉他哪些达人值得寄。

**商业逻辑**：一个浪费的样品成本约 $23，月费 $29，避开一次就回本。数据源 FastMoss API（$0.01/次调用），单次用户查询成本 < $0.20，毛利率 65%+。

## 二、用户（公司创始人）画像

- 技术背景：开发/数据/自动化，能写脚本、读代码
- 启动资金：1-3 万元人民币，要求先用免费资源
- 时间投入：每天 1-2 小时副业
- 3 年目标：规模化 SaaS 公司
- 沟通方式：要求直接执行不问问题，把困难当任务解决，赚钱是唯一目标
- 用户做过 TikTok Shop 美区跨境计划（已否决，原因是时间/资金/模式三重不匹配）

## 三、已完成的决策（不要推翻，除非有新证据）

1. **方向**：不做传统跨境，做"卖给跨境卖家的 SaaS 工具"
2. **产品定位**：不做达人数据库（FastMoss 已占），做"该不该寄样品"的决策层
3. **差异化**：Sample Score 评分（发帖率预测）+ 样品追踪闭环 + 邀约话术生成
4. **数据源**：MVP 用 FastMoss API（$0.01/次，380M 达人），官方 TikTok Affiliate API 是审批制（3 个月+），排队中不阻塞
5. **技术栈**：Next.js 14 + Vercel / Supabase / Python worker（$5 VPS）/ Stripe
6. **红线**：不爬 TikTok、不做 DM 自动化、达人邮箱 outreach 必须带退订、明示非 TikTok 官方
7. **前置未完成**：FastMoss API key（需用户注册 openapi.fastmoss.com → Apply Trial，拿 key 后填入代码）

## 四、四信号评分模型（v1 规则引擎）

| 信号 | 权重 | 来源 |
|------|------|------|
| 30 天视频发布数 | 40% | FastMoss creator 数据 |
| 历史合作品数 | 30% | FastMoss affiliate 记录 |
| 互动率（赞/粉） | 20% | FastMoss |
| 邀约响应速度 | 10% | 用户手动回填 |

分档：70+ 绿灯（寄）/ 40-69 黄灯（犹豫）/ <40 红灯（跳过）。每个分数展示构成，可解释。

## 五、MVP 功能边界（已锁定，6 周开发）

必做 6 模块：达人匹配（输入类目→50 个达人）、Sample Score 评分、筛选工作台+CSV 导出、AI 邀约话术、样品追踪表、认证+Stripe 订阅（Starter $29/50 次，Growth $79 无限，3 次免费试用无需信用卡）。

明确不做（防跑偏）：DM 自动发送、CRM、广告 ROI、中文界面、移动端、双边平台、实时数据、AI 自动荐品。

开发排期：W1 数据层（FastMoss 接入+数据模型）→ W2 评分算法 → W3 筛选工作台 → W4 话术生成+追踪表 → W5 Stripe+部署 → W6 缓冲+种子用户 onboarding。

## 六、竞争格局

直接竞品几乎不存在。间接：FastMoss/EchoTik/Kalodata 卖数据（$49-139/月）不做决策；Social Snowball/Superfiliate（$500+/月）服务品牌不管长尾；代运营机构是获客渠道不是对手。护城河 = 用户回填的样品结果数据飞轮。

## 七、当前状态与文件清单

**已完成**：产品定义（D4）、竞品分析（D5）、落地页 HTML（D6）、冷启动内容包（D7 待执行）

**待办优先级**：
1. 用户注册 FastMoss 拿 API key（阻塞 W1 开发）
2. 落地页部署到 GitHub Pages + Formspree（README_DEPLOY.md 有步骤）
3. 发冷启动内容（d7_coldstart_content.md，目标 50 个 Waitlist 邮箱）
4. W1 开发：FastMoss creator 接口对接 + 评分引擎

**决策闸门**：Waitlist < 30 → 复盘渠道；上线后种子用户 < 3/10 付费 → 重做定价；D90 MRR < $500 → 复盘。

## 八、文件索引（全部在 outputs 目录，迁移时一起拷走）

| 文件 | 内容 |
|------|------|
| project_north_star.md | 战略北极星 + 决策闸门 |
| week0_user_interview_guide.md | 访谈指南（已用桌面调研替代，留档） |
| week0_tech_feasibility_checklist.md | 技术验证清单模板 |
| week0_landing_page_copy.md | 落地页文案 v1（已被 final 版取代） |
| d3_tech_feasibility_report.md | 技术可行性报告（数据源结论） |
| d4_mvp_feature_scope.md | MVP 功能边界 + 定价 |
| d5_competitive_analysis.md | 竞品分析 + 获客渠道 |
| d6_landing_page_final.md | 落地页文案终版 + Carrd 备用方案 |
| d7_coldstart_content.md | Reddit/小红书/YouTube 发帖内容 |
| sampleguard/index.html | 落地页完整实现（深色 SaaS 风格，Formspree 表单） |
| README_DEPLOY.md | GitHub Pages + Formspree 部署指南（15 分钟） |

## 九、FastMoss API 关键信息（已验证）

- 域名：openapi.fastmoss.com，Bearer token 认证
- 达人相关端点（从文档 hash map 确认存在）：
  - POST /creator/v1/search（按条件搜达人）
  - POST /creator/v1/topecommerce（带货达人榜）
  - POST /creator/v1/topfollowers / topgrowth / toppotential / topbluevgrowth
  - POST /creator/v1/promotedproducts（达人带货过的商品）
  - POST /creator/v1/creatorcategory（达人类目）
  - POST /video/v1/search（视频数据，含 attributed sales、CVR）
- 计费：$0.01/次，pagesize>10 按倍数计费，空结果不收费
- 示例请求结构：filter（region/category_id/date_info）+ orderby + page + pagesize
- 免费试用：Apply Trial 入口（需注册）

## 十、下一步对话怎么开场

新会话第一句建议：「读 HANDOFF.md，然后开始 W1 开发：先搭 Next.js 项目骨架和 FastMoss 接入层，API key 稍后提供，先用 mock 数据把评分引擎和页面跑通。」
