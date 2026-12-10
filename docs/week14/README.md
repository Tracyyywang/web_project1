# 第十四周：MyBlog 的 DeepSeek 文章摘要

本次归档对应日历第十四周，老师材料编号为 Week12 / Lab12 / 实战12。
现有后端保留在仓库根目录，前端源码归档于 `frontend/`。
前端副本来自本机 `D:\Web_study\projects\myblog-face`，不包含依赖、构建产物或本地编辑器配置。

## 内容导航

- `../../src/main/java/com/myblog/config/LlmProperties.java`：后端模型配置绑定。
- `../../src/main/java/com/myblog/service/AiService.java`：从数据库读取文章，构造提示词并请求模型。
- `../../src/main/java/com/myblog/controller/AiController.java`：`POST /ai/articles/summarize`。
- `../../frontend/src/views/ArticleDetail.vue`：生成、编辑、核验摘要及风格选项。
- `../labs/lab12.docx`：本次提供的 Lab 手册，包含待填写栏，不代表已完成的实验报告。
- `course/`：课件、实战文档、老师的修改步骤压缩包，以及操作指南。
- `evidence/`：从本次提供的实战文档中原样提取的四张截图；原文档仍保留这些图片。

## 本地运行

1. 使用 JDK 25，启动 MySQL；沿用原项目数据库结构。此归档不包含数据库转储。
2. 设置后端运行环境变量 `MYSQL_USERNAME`、`MYSQL_PASSWORD`、`LLM_API_KEY`。
3. 将 `src/main/resources/application-local.properties.example` 复制为同目录的 `application-local.properties`。该文件已忽略，不要提交真实密钥。
4. 在仓库根目录运行 `./mvnw.cmd spring-boot:run`，或在 IDEA 运行 `MyblogApplication`。
5. 在 `frontend/` 执行 `npm.cmd ci`，再执行 `npm.cmd run dev -- --port 5173 --strictPort`。
6. 打开 `http://localhost:5173/articles`，选择真实文章生成摘要。

业务成功码为 `0`。文章 ID 传字符串，避免大整数精度丢失。
摘要只作为可编辑建议，不自动保存到文章；用户需对照原文核验。
每次真实生成都可能产生服务商费用；本次上传操作不调用模型。

## 现有证据与仍需自行完成的内容

四张截图展示了文章查询、详情页摘要、请求体和本机摘要接口的 HTTP 状态。
这些是用户文档中已有的证据，不是本次上传时重新执行或生成的运行截图。
单凭这些截图不能证明所有边界测试、回归测试和人工核验均已完成。

Lab 内的个人信息、Level2 分析、真实 AI 调试记录、人工核验说明和反思仍需按实际情况填写。
归档不虚构这些记录。课堂提交渠道、要求的分支、截止时间以老师通知为准。
将代码推送到 GitHub 不等于已经提交课程平台。

## 安全边界

- 不上传 `application-local.properties`、`.env`、IDEA 运行配置、真实 API Key 或数据库密码。
- 不上传 `node_modules/`、`dist/`、`target/`、临时编译目录或本机备份。
- 已在对话截图暴露的凭证应由所有者轮换；本次归档不会替用户撤销或修改服务商/数据库凭证。
- 前端没有单独初始化 Git；本仓库的 `frontend/` 是可独立安装运行的源码副本。

## 本次归档检查（2026-12-09）

- 后端执行 `mvn.cmd -B -DskipTests compile`，结果为 BUILD SUCCESS；未运行完整测试套件。
- 原前端执行 `npm.cmd run build`，Vite 构建通过；逐文件摘要比对确认归档副本和原前端一致。
- 对待提交的源码、课件 XML、文档 XML、嵌套 ZIP 文本进行常见密钥格式和私钥格式扫描，未发现匹配项。
- 检查实战文档中的四张 PNG 和课件中的一张 PNG，未发现需要上传的凭证配置截图；这不是对历史提交的完整安全审计。
- 确认本地模型配置未被当前 Git 索引跟踪，且忽略规则生效。
- 本次归档未发送 DeepSeek 请求、未重新验证摘要质量，也未轮换用户凭证。
