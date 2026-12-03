# D3 技术可行性验证清单

## 目的
在写一行代码前，确认三件事能不能做、怎么做、红线在哪。

---

## 验证项 1：达人数据来源

### 核心问题
我们能从哪里获取 TikTok Shop 达人的以下数据：
- 达人 ID / 用户名 / 昵称
- 粉丝数 / 点赞数 / 视频数
- 垂直类目（美妆/宠物/家居/等）
- 是否开通 TikTok Shop 联盟（affiliate program）
- 历史带货记录（带过什么产品、成交量、佣金）
- 联系方式（邮箱 / TikTok DM 入口）

### 可能的数据源（逐个验证）

#### 1. TikTok 官方 API
- **TikTok for Developers API**：https://developers.tiktok.com/
  - 验证：能否通过 API 获取达人的公开资料？
  - 验证：Content Posting API / Research API 是否包含联盟数据？
  - 结论：✅ 可用 / ⚠️ 部分可用（哪些字段缺失）/ ❌ 不可用

#### 2. TikTok Shop Seller Center API
- **TikTok Shop Open Platform**：https://seller-us.tiktok.com/
  - 验证：卖家账号是否能通过 API 拉取"可合作的联盟达人列表"？
  - 验证：需要什么权限？（需要先开店吗？需要审批吗？）
  - 结论：✅ / ⚠️ / ❌

#### 3. 第三方数据平台
- **FastMoss**：https://www.fastmoss.com/ — TikTok Shop 数据工具
- **EchoTik**：https://www.echotik.com/ — 达人数据库
- **Kolsquare / Upfluence**：综合 influencer 数据平台
  - 验证：是否有 API？价格是多少？数据覆盖率如何？
  - 试用：注册试用账号，导出 10 个达人数据看质量
  - 结论：✅ 可对接 / ⚠️ 太贵或数据不全 / ❌ 不适合

#### 4. 爬虫 / 自建数据
- **方案**：用 Playwright / Puppeteer 模拟浏览器，爬取 TikTok 前台达人主页
  - 技术难点：反爬（IP 封禁、验证码、设备指纹）
  - 合规风险：是否违反 TikTok ToS？（查阅 https://www.tiktok.com/legal/page/global/terms-of-service/en）
  - 维护成本：TikTok 页面结构变化频率？
  - 结论：✅ 可行但高风险 / ⚠️ 只能小规模 / ❌ 不碰

### 决策矩阵（D3 结束时填写）

| 数据源 | 可用性 | 成本 | 覆盖率 | 合规性 | 维护难度 | 是否采用 |
|--------|--------|------|--------|--------|----------|----------|
| 官方 API |  |  |  | ✅ |  |  |
| Seller Center API |  |  |  | ✅ |  |  |
| 第三方平台 |  |  |  | ✅ |  |  |
| 自建爬虫 |  |  |  | ⚠️ |  |  |

**MVP 数据策略（D3 结束时确定）**：
- 主数据源：____________
- 备用方案：____________
- 预算：____________/月

---

## 验证项 2：达人邀约自动化

### 核心问题
我们能否自动化或半自动化地向达人发送合作邀约？

### 可能的方式

#### 1. TikTok Shop 联盟后台官方邀约
- **路径**：Seller Center → Creator Marketplace → 批量邀约
- 验证：是否有 API 支持？还是只能手动点？
- 验证：批量邀约有没有频率限制（每天/每周上限）？
- 结论：✅ / ⚠️ / ❌

#### 2. 邮件自动化
- **前提**：能拿到达人的邮箱
- 工具：SendGrid / Mailgun / Loops.so
- 验证：达人邮箱公开率有多高？（从样本测试 50 个达人，看多少有公开邮箱）
- 合规：邮件自动化是否会被标记为 spam？（需要加 unsubscribe 链接）
- 结论：✅ / ⚠️ / ❌

#### 3. TikTok DM 自动化
- **方案**：模拟浏览器自动发私信
- 风险：非常容易被检测为机器人 → 账号封禁
- 结论：❌ 不推荐（除非有官方 API）

### MVP 邀约策略（D3 结束时确定）
- **方案**：____________（比如"导出达人列表 + 话术模板，用户手动复制到 TikTok"）
- **自动化程度**：全自动 / 半自动 / 纯辅助
- **合规红线**：不做 ____________

---

## 验证项 3：技术栈确认

### 前端
- **框架**：Next.js 14 (App Router)
- **部署**：Vercel（免费层支持 100GB 带宽/月，够前期用）
- **UI**：Tailwind CSS + shadcn/ui（快速搭建）

### 后端
- **数据库**：Supabase（PostgreSQL，免费层 500MB，够存 10 万条达人数据）
- **认证**：Supabase Auth（内置邮箱登录 + OAuth）
- **API**：Next.js API Routes

### 数据处理
- **抓取/清洗**：Python（Playwright + pandas）
- **运行环境**：本地 / 一台 $5/月 VPS（Hetzner / DigitalOcean）
- **调度**：cron job / GitHub Actions（免费）

### 支付
- **收款**：Stripe（手续费 2.9% + $0.30，支持订阅）
- **前期**：用 Stripe Test Mode，等有真实用户再上 Live

### 预估成本（月）
- Vercel：$0（免费层）
- Supabase：$0（免费层，超了再升级 $25/月）
- VPS：$5
- 域名 + 邮箱：~$8/月
- 第三方数据 API：$50～200（待 D3 确定）
- **合计**：< $100/月

---

## 验证项 4：合规红线

### 需要明确的法律/平台规则边界

#### TikTok Terms of Service
- 阅读：https://www.tiktok.com/legal/page/global/terms-of-service/en
- 重点条款：
  - 是否禁止第三方工具访问平台数据？
  - 是否禁止自动化操作（bot / scraping）？
- **结论**：____________

#### 数据隐私（GDPR / CCPA）
- 我们存储的达人数据（邮箱、公开资料）是否涉及个人隐私？
- 是否需要 Privacy Policy？（需要，用 Termly 生成免费版）
- 是否需要用户明确同意才能发邮件？（需要，邮件里加 unsubscribe）

#### 知识产权
- 我们的工具是否会被 TikTok 认为侵犯其数据权利？
- 对策：只抓取公开数据 + 明确告知用户我们不隶属 TikTok

---

## D3 交付物

**技术可行性报告**（1 页）：
- 达人数据来源：____________（主 + 备）
- 邀约自动化程度：____________
- 技术栈确认：✅
- 合规红线：____________（哪些不能做）
- MVP 开发时间估算：______周
- 月运营成本：$______

**如果任何一项的结论是"不可行且无替代方案"，立即回到战略层重新选方向。**
