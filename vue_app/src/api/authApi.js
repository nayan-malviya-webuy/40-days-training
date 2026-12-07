import http from "./http";

export const authApi = {
    login: (body) => http.post('/auth/login', body, { silent : true}).then((r) => r.data),
    me: () => http.get('/auth/me').then((r) => r.data),
}