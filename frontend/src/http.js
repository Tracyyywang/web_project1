import axios from 'axios'

//创建一个供文章请求共用的客户端
export const http = axios.create({
    baseURL: 'http://localhost:8080', //集中保存后端地址
    timeout: 8000, //请求超时上限为8000毫秒
})

//输出请求成功或失败日志，并继续传递响应/错误
http.interceptors.response.use(
    response => {
        console.info('[http 响应]', response.config.url, response.status)

        const body = response.data

        if (body.code !== 0) {
            throw new Error(body.message || 'request failed')
        }

        return response
    },
    error => {
        console.error(
            '[http 失败]',
            error.config?.url,
            error.response?.status,
            error.message,
        )
        return Promise.reject(error)
    },
)

//检查 Result 的业务码，返回拆包后的 body.data
export async function getData(url, config) {
    const { data: body } = await http.get(url, config)
    return body.data
}


async function send(method, url, payload) {
    const { data: body } = await http[method](url, payload)

    if (body.code !== 0) {
        throw new Error(body.message || 'request failed')
    }

    return body.data
}

export const postData = (url, payload) => {
    return send('post', url, payload)
}

export const putData = (url, payload) => {
    return send('put', url, payload)
}

export async function deleteData(url) {
    const { data: body } = await http.delete(url)

    if (body.code !== 0) {
        throw new Error(body.message || 'request failed')
    }

    return body.data
}
