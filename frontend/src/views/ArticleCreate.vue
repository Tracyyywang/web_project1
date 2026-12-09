<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { postData } from '../http.js'

const router = useRouter()

const title = ref('')
const content = ref('')
const loading = ref(false)
const error = ref('')
const success = ref('')

async function onSubmit() {
  error.value = ''
  success.value = ''

  if (!title.value.trim()) {
    error.value = '标题不能为空'
    return
  }

  if (!content.value.trim()) {
    error.value = '内容不能为空'
    return
  }

  loading.value = true

  try {
    const article = await postData('/articles', {
      title: title.value.trim(),
      content: content.value.trim(),
    })

    success.value = '发布成功'

    setTimeout(() => {
      router.push(`/articles/${article.id}`)
    }, 500)
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section class="form-page">
    <h2>发表文章</h2>

    <form @submit.prevent="onSubmit">
      <label for="title">标题</label>
      <input
        id="title"
        v-model="title"
        type="text"
        placeholder="请输入文章标题"
      />

      <label for="content">内容</label>
      <textarea
        id="content"
        v-model="content"
        rows="10"
        placeholder="请输入文章内容"
      />

      <div class="actions">
        <button type="submit" :disabled="loading">
          {{ loading ? '发布中...' : '发布文章' }}
        </button>

        <RouterLink to="/articles">返回列表</RouterLink>
      </div>

      <p v-if="error" class="error">{{ error }}</p>
      <p v-if="success" class="success">{{ success }}</p>
    </form>
  </section>
</template>

<style scoped>
.form-page {
  max-width: 640px;
}

form {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

label {
  margin-top: 12px;
  font-weight: 600;
}

input,
textarea {
  box-sizing: border-box;
  width: 100%;
  padding: 10px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font: inherit;
}

textarea {
  resize: vertical;
}

.actions {
  display: flex;
  gap: 16px;
  align-items: center;
  margin-top: 16px;
}

button {
  padding: 9px 18px;
  border: 0;
  border-radius: 6px;
  color: white;
  background: #2563eb;
  cursor: pointer;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.error {
  color: #b91c1c;
}

.success {
  color: #15803d;
}
</style>