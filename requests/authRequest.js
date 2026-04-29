import http from 'k6/http';
import { URLS } from '../config/urls.js';

export function loginRequest(payload){
    const url = URLS.login;
    const body = JSON.stringify(payload);

    return http.post(url,body);
}

export function getAuthToken(payload) {
    const response = loginRequest(payload);
    const body = response.json();

    return body?.data?.token ?? body?.token ?? body?.result?.token;
}

