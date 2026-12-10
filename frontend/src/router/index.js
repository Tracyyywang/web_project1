// import { createRouter, createWebHistory } from 'vue-router'
// import ArticleList from '../views/ArticleList.vue'
// import ArticleDetail from '../views/ArticleDetail.vue'
//
// const router = createRouter({
//   history: createWebHistory(),
//   routes: [
//     { path: '/', redirect: '/articles' },
//     { path: '/articles', component: ArticleList },
//     { path: '/articles/:id', component: ArticleDetail },
//   ],
// })
//
// export default router


import { createRouter, createWebHistory } from 'vue-router'
import ArticleList from '../views/ArticleList.vue'
import ArticleDetail from '../views/ArticleDetail.vue'
import ArticleCreate from '../views/ArticleCreate.vue'
import ArticleEdit from '../views/ArticleEdit.vue'

const router = createRouter({
  history: createWebHistory(),

  routes: [
    {
      path: '/',
      redirect: '/articles',
    },
    {
      path: '/articles',
      component: ArticleList,
    },
    {
      path: '/articles/:id',
      component: ArticleDetail,
    },
    {
      path: '/articles/:id/edit',
      component: ArticleEdit,
    },
    {
      path: '/new',
      component: ArticleCreate,
    },
  ],
})

export default router
