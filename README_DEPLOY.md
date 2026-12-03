# SampleGuard 落地页部署指南（零成本，15 分钟上线）

## 路径：GitHub Pages（完全免费，无水印，无限制）

### 第 1 步：建 Formspree 表单（5 分钟，收邮箱用）

1. 打开 [formspree.io](https://formspree.io)，用 GitHub 或邮箱注册（免费）
2. 点 **New Form**
3. 拿到一个地址，形如 `https://formspree.io/f/abcdwxyz`
4. 把这个地址里的 `abcdwxyz` 记下来

**免费额度**：每月 50 条提交。超出再考虑升级（前期够用，冷启动目标就是 50 个邮箱）。

### 第 2 步：改一行代码（1 分钟）

打开 `sampleguard/index.html`，找到这一行（在文件最底部 `<script>` 里）：

```
const FORMSPREE_URL = 'https://formspree.io/f/YOUR_FORM_ID';
```

把 `YOUR_FORM_ID` 换成第 1 步拿到的 ID。就这一处。

### 第 3 步：发布到 GitHub Pages（8 分钟）

1. 登录 [github.com](https://github.com)（没有就注册）
2. 点 **New repository**，名字填 `sampleguard`，选 **Public**，创建
3. 点 **Add file → Upload files**，把 `index.html` 拖进去，Commit
4. 进 **Settings → Pages**
5. Source 选 **Deploy from a branch**，Branch 选 **main**，文件夹选 **/(root)**，Save
6. 等 1～2 分钟，刷新，页面顶部会显示你的网址：

```
https://你的用户名.github.io/sampleguard/
```

### 第 4 步：验证（1 分钟）

1. 打开上线地址，看页面是否正常
2. 在表单里填一个测试邮箱提交
3. 去 Formspree 后台 → Form → Submissions，确认收到
4. 去注册 Formspree 用的邮箱，确认收到通知邮件
5. Formspree 后台把测试提交删掉，保持数据干净

**至此落地页上线，全程 $0。**

---

## 部署完成后的动作（D7 冷启动）

所有发帖内容在 `d7_coldstart_content.md` 里，把 `[LANDING PAGE URL]` 全部替换成你的 `https://用户名.github.io/sampleguard/`。

发布顺序：
1. Reddit r/TikTokshop（英文主帖）
2. 小红书（中文笔记）
3. YouTube 5 条评论

---

## 常见问题

**Q: GitHub Pages 会不会太慢？**  
A: 有全球 CDN，速度没问题。比 Carrd 免费版还稳。

**Q: 以后能换自定义域名吗？**  
A: 能。repo 的 Settings → Pages → Custom domain，填上以后买的域名即可，页面不用改。

**Q: 表单数据在哪看？**  
A: Formspree 后台，可导出 CSV。等超过 50 条/月，换 Google Form（完全免费无限量）或直接接 Supabase。

**Q: 页面要改文案怎么办？**  
A: 直接改 `index.html`，Commit，1 分钟后自动生效。
