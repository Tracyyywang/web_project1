//Axios助手（更智能）
import { getData, deleteData, http } from './http.js'

export async function fetchArticles() {
    return getData('/articles', {
        params: {
            page: 1,
            size: 10,
        },
    })
}

export async function fetchArticle(id) {
    return getData(`/articles/${id}`)
}

export async function deleteArticle(id) {
    return deleteData(`/articles/${id}`)
}

export async function summarizeArticle(id, style = 'plain') {
    const { data: body } = await http.post(
        '/ai/articles/summarize',
        { articleId: String(id), style },
        { timeout: 75000 },
    )
    return body.data
}

// // fetch小助手
// // 内核:怎么拆
// async function getJson(url) {
//     const res = await fetch(url)
//     const body = await res.json()
//
//     if (body.code !== 0) {
//         throw new Error(body.message || 'request failed')
//     }
//
//     return body.data
// }
//
// // 电线:去哪拿
// /**
//  * 拉文章列表 → 真身 PageResult { items: [...], total: n }
//  * 对应后端:GET http://localhost:8080/articles
//  */
//
// export async function fetchArticles() {
//     return getJson('http://localhost:8080/articles?page=1&size=10')
// }
//
// /**
//  * 拉单篇文章 → 真身 Article { id, title, content }
//  * 对应后端:GET http://localhost:8080/articles/{id}
//  */
//
// export async function fetchArticle(id) {
//     return getJson(`http://localhost:8080/articles/${id}`)
// }