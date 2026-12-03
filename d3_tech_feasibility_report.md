# D3 技术可行性报告（2026-12-03 完成）

## 一句话结论
**MVP 技术路线可行**：数据层用 FastMoss API（$0.01/次调用）起步，官方 Affiliate API 作为长期路径（审核需数月，立即提交申请），邀约自动化 MVP 阶段做半自动（导出+话术），不碰 DM 机器人。

---

## 验证项 1：达人数据来源 —— ✅ 可行

### 主数据源（MVP 采用）：FastMoss Developer API
- 覆盖：380M+ 达人、620M+ 商品、20 个市场，含达人联系方式、带货记录、视频/直播数据
- 价格：[$0.01/次调用（pagesize≤10），空结果不计费](http://openapi.fastmoss.com/api/overview.html)
- 提供现成的 [creatorlist、salesrank 等接口文档](http://openapi.fastmoss.com/api/overview.html)
- 成本测算：一次匹配查询 ≈ 10 次调用（筛选 100 达人）≈ $0.10。月 50 个活跃用户 × 20 次查询 = 1 万次调用 = **$100/月数据成本**，可随用量增长，边际成本可控
- 备选：EchoTik API（100M+ 达人数据，另有 REST 接口）—— 作为议价筹码和故障备份

### 官方 API（长期路径）：TikTok Shop Partner Center
- [Affiliate Creator API 存在](https://partner.tiktokshop.com/docv2/page/affiliate-creator-api-overview)，包含达人联盟合作管理接口
- **但 Creator Collaboration 属于审批制类目**：[2026 年 7 月起接口在 OpenAPI 文档中可见，但仍需类目审核](https://partner.tiktokshop.com/docv2/page/tts-affiliate-creator-collaboration-developer-onboarding-termination-rules)，美区需合规+法务审查，[周期约 3 个月以上](https://dev.to/pikacho/tiktok-shop-api-how-official-access-works-and-what-1112-products-show-about-prices-and-sales-e5i)
- **行动项：立即提交 Partner Center 开发者申请**（审批排队期间不阻塞 MVP 开发）

### 自建爬虫：❌ 不做
维护成本高、违反 ToS 风险大、有现成合规数据源，无必要。

---

## 验证项 2：邀约自动化 —— ⚠️ 半自动

- TikTok Shop 联盟后台本身支持 Target Collaboration 定向邀约，但公开 API 权限未批下来前无法程序化
- 邮件邀约：达人邮箱在 FastMoss 数据中可获取，用 Loops/SendGrid 发送，需加 unsubscribe（合规）
- DM 机器人：❌ 不做，封号风险
- **MVP 方案**：导出达人列表（含联系方式）+ AI 生成的个性化邀约话术 → 用户复制发送。把"10 小时找达人"压缩成"10 分钟筛达人 + 1 小时发邀约"

---

## 验证项 3：技术栈 —— ✅ 确认

Next.js 14 + Vercel（免费层）/ Supabase（免费层）/ Python worker（$5 VPS）/ FastMoss API（按量）/ Stripe。月固定成本 < $30 + 按量数据成本。

---

## 验证项 4：合规红线

1. 不爬 TikTok 页面、不模拟用户操作、不做 DM 自动化
2. 达人邮箱 outreach 邮件必须带退订链接（CAN-SPAM/GDPR）
3. 工具明示"非 TikTok 官方产品"
4. FastMoss 数据转售需确认其 API 条款允许在 SaaS 中作为加工原料使用（**签约前必查，这是本周遗留的一个 open question**）

---

## 战略层发现（比技术结论更重要）

FastMoss 自己也把达人数据卖给卖家（$49～139/月），**所以我们的产品不能是"达人数据库"，那个市场已被占住**。我们的定位必须上移一层：

**数据是原料，我们卖的是决策**——"这个达人值不值得寄样品"的判断。具体是三个 FastMoss 不做的环节：
1. **发帖率评分**：预测达人收到样品后实际发视频的概率（基于历史发帖频次、样品响应记录）
2. **样品 ROI 追踪**：寄样 → 是否发布 → 视频数据 → 带货 GMV，一条链路记录
3. **邀约工作台**：批量个性化话术 + 发送节奏管理

竞品风险：FastMoss 可能自己加这层。护城河：我们小、快、专，只做这一件事；且官方 API 审批下来后有数据优势。

---

## MVP 开发排期（确认版，6 周）

- W1：FastMoss API 接入 + 达人数据拉取管道 + 数据模型
- W2：评分算法（发帖率 v1：基于历史数据的启发式规则，不用 ML）
- W3：筛选工作台 UI + CSV 导出
- W4：邀约话术生成（AI）+ 样品追踪表
- W5：Stripe 接入 + 认证 + 部署
- W6：缓冲、修 bug、种子用户 onboarding

## 本周遗留问题（下周关闭）
- [ ] FastMoss API 条款是否允许数据在 SaaS 中增值使用
- [ ] EchoTik API 定价对比（作为谈判筹码）
- [ ] 提交 TikTok Partner Center 开发者申请（排队不花钱）
