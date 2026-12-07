import http from './http'

export const productsApi = {
    list: (params = {}, signal) =>
        http.get('/products', { params, signal }).then((r) => r.data.products),

    search: (q, params = {}, signal) =>
        http.get('/products/search', { params: { q, ...params }, signal }).then((r) => r.data.products),

    byCategory: (slug, params = {}, signal) =>
        http.get(`/products/category/${slug}`, { params, signal }).then((r) => r.data.products),

    byId: (id, signal) => http.get(`/products/${id}`, { signal }).then((r) => r.data),

    byEndpoint: (endpoint, signal) =>
    http.get(endpoint, { signal }).then((r) => {
        return r.data.products ?? r.data
    }),
}