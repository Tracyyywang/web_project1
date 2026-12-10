<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getData, putData } from '../http.js'

const route = useRoute()
const router = useRouter()

const id = route.params.id

const title = ref('')
const content = ref('')
const loading = ref(true)
const saving = ref(false)
const error = ref('')
const success = ref('')

onMounted(async () => {
  try {
    const article = await getData(`/articles/${id}`)

    title.value = article.title || ''
    content.value = article.content || ''
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
})

async function onSave() {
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

  saving.value = true

  try {
    await putData(`/articles/${id}`, {
      title: title.value.trim(),
      content: content.value.trim(),
    })

    success.value = '保存成功'

    setTimeout(() => {
      router.push(`/articles/${id}`)
    }, 500)
  } catch (e) {
    error.value = e.message
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <section class="form-page">
    <p v-if="loading">正在加载文章...</p>

    <template v-else>
      <h2>编辑文章</h2>

      <form @submit.prevent="onSave">
        <label for="title">标题</label>
        <input id="title" v-model="title" type="text" />

        <label for="content">内容</label>
        <textarea id="content" v-model="content" rows="10" />

        <div class="actions">
          <button type="submit" :disabled="saving">
            {{ saving ? '保存中...' : '保存修改' }}
          </button>

          <RouterLink :to="`/articles/${id}`">
            返回详情
          </RouterLink>
        </div>

        <p v-if="error" class="error">{{ error }}</p>
        <p v-if="success" class="success">{{ success }}</p>
      </form>
    </template>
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