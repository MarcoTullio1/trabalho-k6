import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
    // Cenário de Carga (Load)
    stages: [
        { duration: '1m', target: 50 },  // Sobe para 50 usuários em 1 min (Ramp-up)
        { duration: '2m', target: 50 },  // Mantém 50 usuários por 2 min (Platô)
        { duration: '30s', target: 0 },  // Desce para 0 em 30s (Ramp-down)
    ],
    // SLA (Limites aceitáveis)
    thresholds: {
        http_req_duration: ['p(95)<500'], // 95% das requisições devem ser mais rápidas que 500ms
        http_req_failed: ['rate<0.01'],   // Menos de 1% de erro
    },
};

export default function () {
    // Define o corpo da requisição (JSON)
    const payload = JSON.stringify({
        produto: 'notebook_gamer',
        quantidade: 1
    });

    const params = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    // Envia POST para /checkout/simple (Simula compra simples)
    const res = http.post('http://localhost:3000/checkout/simple', payload, params);

    // Verifica se deu certo (Status 201 Created ou 200 OK)
    check(res, {
        'status is 201': (r) => r.status === 201 || r.status === 200,
    });

    sleep(1);
}