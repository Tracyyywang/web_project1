<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { fetchArticle, summarizeArticle } from '../api.js'

const route = useRoute()
const article = ref(null)
const loading = ref(true)
const error = ref('')
const summaryStyle = ref('plain')

onMounted(async () => {
  try {
    article.value = await fetchArticle(route.params.id)
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
})

const summarizing = ref(false)
const summaryError = ref('')
const summary = ref('')
const summaryVerified = ref(false)

async function askSummary() {
  if (summarizing.value || !article.value) return
  summarizing.value = true
  summaryError.value = ''
  summary.value = ''
  summaryVerified.value = false

  try {
    const data = await summarizeArticle(article.value.id, summaryStyle.value)
    if (!data?.summary?.trim()) {
      throw new Error('AI返回了空摘要，请稍后再试')
    }
    summary.value = data.summary
  } catch (e) {
    summaryError.value = e.code === 'ECONNABORTED'
      ? '等待AI回复超时，请先检查后端，再手动重试'
      : (e.message || '摘要生成失败，请稍后重试')
  } finally {
    summarizing.value = false
  }
}
</script>

<template>
  <main class="page">
    <p v-if="loading" class="loading">加载中...</p>
    <p v-else-if="error" class="error">加载失败：{{ error }}</p>
    <article v-else-if="article" class="article">
      <h1>{{ article.title }}</h1>
      <p class="content">{{ article.content }}</p>
      <section class="ai-panel">
        <div class="ai-head">
          <h2>AI摘要助手</h2>
          <button type="button" :disabled="summarizing" @click="askSummary">
            {{ summarizing ? 'AI正在生成…' : '生成AI摘要' }}
          </button>
        </div>

        <p>
          <label for="summary-style">摘要风格：</label>
          <select id="summary-style" v-model="summaryStyle" :disabled="summarizing">
            <option value="plain">普通摘要</option>
            <option value="beginner">小白能懂</option>
            <option value="bullet">三个要点</option>
          </select>
        </p>

        <p v-if="summarizing" role="status">正在阅读这篇文章，请稍候…</p>
        <p v-else-if="summaryError" class="error" role="alert">{{ summaryError }}</p>

        <div v-else-if="summary" class="ai-suggestion">
          <p class="ai-tag">AI建议：请对照原文，修改后再采用</p>
          <label for="summary-draft">可编辑的摘要草稿</label>
          <textarea
            id="summary-draft"
            v-model="summary"
            rows="6"
            @input="summaryVerified = false"
          ></textarea>
          <button
            type="button"
            :disabled="!summary.trim()"
            @click="summaryVerified = true"
          >我已对照原文核验</button>
          <p v-if="summaryVerified">已标记核验；草稿只保留在本页，尚未写入文章。</p>
        </div>
      </section>
      <p class="time" v-if="article.createdAt">创建时间：{{ article.createdAt }}</p>
    </article>

    <router-link class="back" to="/articles">返回文章列表</router-link>
    <router-link
      v-if="article"
      class="edit"
      :to="`/articles/${article.id}/edit`"
    >
      编辑文章
    </router-link>
  </main>
</template>

<style scoped>
.page {
  max-width: 720px;
  margin: 40px auto;
  padding: 0 20px;
  font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
}

.article h1 {
  color: #2c3e50;
  border-bottom: 2px solid #42b883;
  padding-bottom: 12px;
}

.content {
  white-space: pre-wrap;
  line-height: 1.8;
  color: #303846;
}

.time,
.loading {
  color: #7f8c8d;
}

.error {
  color: #c0392b;
}

.back {
  display: inline-block;
  margin-top: 24px;
  color: #2c7a5a;
}

.edit {
  display: inline-block;
  margin-top: 24px;
  margin-left: 16px;
  color: #2563eb;
}

.ai-panel {
  margin-top: 24px;
  padding: 16px;
  background: #f8fafc;
  border: 1px dashed #94a3b8;
  border-radius: 10px;
}
.ai-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.ai-head h2 { margin: 0; font-size: 18px; }
.ai-tag { color: #92400e; background: #fef3c7; padding: 8px; }
.ai-panel textarea { display: block; box-sizing: border-box; width: 100%; margin: 8px 0 12px; font: inherit; line-height: 1.7; }
.ai-panel button { cursor: pointer; padding: 8px 12px; }
.ai-panel button:disabled { opacity: 0.6; cursor: not-allowed; }
</style>
