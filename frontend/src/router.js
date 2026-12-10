import { createRouter, createWebHistory } from 'vue-router'
import ArticleList from './views/ArticleList.vue'
import ArticleDetail from './views/ArticleDetail.vue'

export default createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', component: ArticleList },
        { path: '/articles/:id', component: ArticleDetail },
        { path: '/new', component: ArticleCreate },
        { path: '/articles/:id/edit', component: ArticleEdit },
        { path: '/articles/:id/delete', component: ArticleDelete }
    ],
})