import http from 'k6/http';
import { sleep } from 'k6';

export const options = {
    // Cenário de Pico (Spike)
    stages: [
        { duration: '30s', target: 10 },  // 1. Aquecimento (pouca gente)
        { duration: '10s', target: 300 }, // 2. PULO GIGANTE (de 10 pra 300 em 10s)
        { duration: '1m', target: 300 },  // 3. Tenta segurar o pico
        { duration: '10s', target: 10 },  // 4. A poeira baixa
    ],
};

export default function () {
    // Alvo: Checkout simples (I/O)
    // PDF pede endpoint /simple para o teste de Pico 
    const payload = JSON.stringify({
        produto: 'promocao_relampago',
        valor: 9.99
    });

    const params = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    // CORRIGIDO: Porta 3000 e endpoint /checkout/simple
    http.post('http://localhost:3000/checkout/simple', payload, params);
    sleep(1);
}