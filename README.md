# 整体项目流程

## 第十四周课程归档

本周新增 DeepSeek 文章摘要、建议编辑与人工核验、摘要风格选项。
后端源码在本仓库根目录，前端源码副本在 `frontend/`；课程材料、操作指南和已有截图见 [本周索引](docs/week14/README.md)。
本地密钥配置不上传；首次运行请按索引复制无密钥配置模板并设置环境变量。

## 1. HTTP客户端
浏览器/Apifox/Powershell

## 2. MessageController
识别路径、接收参数

## 3. 判断请求类型
### POST/messages
MessagesService.create：校验content，将MessageRequest转成Message

### GET/messages/{id}
MessageService.findById：查询指定id

### GET/messages?keyword=...&page=...&size=...
MessageService.search：转交搜索分页请求

## 4.MessageRepository接口
DBMessageRepository实现

## 5.MessageMapper：insert/selectById/selectPage

## 6.MySQL
持久存储；执行关键词过滤、排序、分页

## 7.查询结果沿 Mapper -> Repository -> Service返回

## 8.Controller
列表结果转为PageResult
其他接口保持原返回行为

## 9.Spring将返回值转换为HTTP响应JSON
