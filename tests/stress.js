import http from 'k6/http';
import { sleep } from 'k6';

export const options = {
    stages: [
        { duration: '2m', target: 200 },
        { duration: '2m', target: 500 },
        { duration: '2m', target: 1000 },
    ],
};

export default function () {
    const payload = JSON.stringify({
        produto: 'bitcoin_miner',
        hash: '8743b52063cd84097a65d1633f5c74f5'
    });

    const params = { headers: { 'Content-Type': 'application/json' } };

    // CORRIGIDO: Porta 3000
    http.post('http://localhost:3000/checkout/crypto', payload, params);

    sleep(1);
}