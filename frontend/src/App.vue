<template>
  <div class="app-shell">
    <header class="app-nav">
      <h1>MyBlog</h1>

      <nav>
        <RouterLink to="/articles">文章列表</RouterLink>
        <RouterLink to="/new">发表文章</RouterLink>
      </nav>
    </header>

    <main>
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.app-shell {
  max-width: 720px;
  margin: 0 auto;
  padding: 16px;
}

.app-nav {
  border-bottom: 1px solid #e5e7eb;
  padding-bottom: 16px;
  margin-bottom: 24px;
}

.app-nav h1 {
  margin: 0 0 12px;
  color: #2c3e50;
}

.app-nav nav {
  display: flex;
  gap: 16px;
}

.app-nav a {
  color: #2563eb;
  text-decoration: none;
}

.app-nav a.router-link-active {
  font-weight: 700;
}
</style>