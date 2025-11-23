import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
    vus: 1, // 1 usuário virtual
    duration: '30s', // duração do teste
};

export default function () {
    // Tenta acessar a rota de saúde da API
    const res = http.get('http://localhost:3000/health');

    // Verifica se a resposta foi 200 OK
    check(res, {
        'status is 200': (r) => r.status === 200,
    });
    sleep(1);
}