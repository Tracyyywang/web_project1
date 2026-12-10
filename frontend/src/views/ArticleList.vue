<script setup>
// ============ Week09 列表页:脸的第一间房 ============
// 链路纪律在组件层的落点:本组件只管【第③步渲染】,
// 第①步 fetch 和第②步拆包都住在 ../api.js —— 页面不自己发请求、不自己猜数据
import { ref, onMounted } from 'vue'
import { fetchArticles, deleteArticle } from '../api.js'

// ---------- 页面的记忆 ----------
const articles = ref([])     // 真话容器:等 fetch 回来填 PageResult.items
const error = ref('')        // 诚实表情之一:失败时说失败
const loading = ref(true)    // 诚实表情之二:加载中说加载中(Level 3 的 Loading 态)
                             // —— 初始为 true,拿到结果(无论成败)后翻回 false
const deletingId = ref(null)
const success = ref('')

// ---------- 组件挂载 → 发请求 → 拆好的真身 → 填进记忆 ----------

async function loadArticles() {
  loading.value = true
  error.value = ''

  try {
    const data = await fetchArticles()
    articles.value = data.items
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}

onMounted(loadArticles)

async function onDelete(article) {
  const confirmed = window.confirm(
    `确定要删除文章“${article.title}”吗？此操作不可撤销。`
  )

  if (!confirmed) {
    return
  }

  deletingId.value = article.id
  error.value = ''
  success.value = ''

  try {
    await deleteArticle(article.id)
    success.value = '文章删除成功'
    await loadArticles()
  } catch (e) {
    error.value = `删除失败：${e.message}`
  } finally {
    deletingId.value = null
  }
}
</script>

<template>
  <div class="page">
    <h1>MyBlog</h1>

    <!-- 三种诚实表情:顺序很重要 —— 先查失败,再查加载,最后查空,都不是才画真话 -->
    <p v-if="error" class="error">加载失败:{{ error }}</p>

    <p v-else-if="loading" class="loading">加载中…</p>

    <p v-else-if="articles.length === 0" class="empty">还没有文章</p>

    <!-- 真话区:每一个字都能在 GET /articles 的响应里找到出处 -->
    <ul v-else class="articles">
      <li v-for="article in articles" :key="article.id" class="article-item">
        <div class="article-main">
          <RouterLink
            class="article-title"
            :to="`/articles/${article.id}`"
          >
            {{ article.title }}
          </RouterLink>

          <p class="article-preview">
            {{ article.content }}
          </p>
        </div>

        <div class="article-actions">
          <RouterLink
            class="edit-button"
            :to="`/articles/${article.id}/edit`"
          >
            编辑
          </RouterLink>

          <button
            class="delete-button"
            type="button"
            :disabled="deletingId === article.id"
            @click="onDelete(article)"
          >
            {{ deletingId === article.id ? '删除中...' : '删除' }}
          </button>
        </div>
      </li>
    </ul>
    <p v-if="error" class="error">操作失败：{{ error }}</p>
    <p v-if="success" class="success">{{ success }}</p>
    <p v-else-if="loading" class="loading">正在加载文章...</p>
    <p v-else-if="articles.length === 0" class="empty">
      当前还没有文章。
    </p>
  </div>
</template>

<style scoped>
.page {
  max-width: 640px;
  margin: 40px auto;
  padding: 0 16px;
  font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
}
h1 {
  color: #2c3e50;
  border-bottom: 2px solid #42b883;
  padding-bottom: 8px;
}
.articles {
  list-style: none;
  padding: 0;
}
.articles li {
  margin: 10px 0;
  padding: 8px 0;
  border-bottom: 1px dashed #e0e0e0;
}
.articles a {
  text-decoration: none;
  color: #2c3e50;
  font-size: 16px;
}
.articles a:hover {
  color: #42b883;
}
.error   { color: #c0392b; }   /* 失败:红色,一眼可辨 */
.loading { color: #7f8c8d; }   /* 加载:灰色,安静的等待 */
.empty   { color: #7f8c8d; }   /* 空:灰色,诚实的告白 */

.article-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  margin: 14px 0;
  padding: 16px;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  background: #ffffff;
  box-shadow: 0 6px 16px rgba(15, 23, 42, 0.06);
}

.article-main {
  min-width: 0;
  flex: 1;
}

.article-title {
  color: #1e293b;
  font-size: 18px;
  font-weight: 700;
  text-decoration: none;
}

.article-title:hover {
  color: #2563eb;
}

.article-preview {
  display: -webkit-box;
  overflow: hidden;
  margin: 8px 0 0;
  color: #64748b;
  line-height: 1.6;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.article-actions {
  display: flex;
  flex-shrink: 0;
  gap: 8px;
  align-items: center;
}

.edit-button,
.delete-button {
  padding: 8px 12px;
  border: 0;
  border-radius: 8px;
  font: inherit;
  cursor: pointer;
  text-decoration: none;
}

.edit-button {
  color: #1d4ed8;
  background: #dbeafe;
}

.delete-button {
  color: #b91c1c;
  background: #fee2e2;
}

.delete-button:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}

.success {
  color: #15803d;
}

@media (max-width: 640px) {
  .article-item {
    align-items: flex-start;
    flex-direction: column;
  }

  .article-actions {
    width: 100%;
  }

  .edit-button,
  .delete-button {
    flex: 1;
    text-align: center;
  }
}
</style>
