import { useState, useEffect } from 'react';
import axios from 'axios';
import './ConversorDeMoedas.css';

const API_KEY = "d7a543df3e28b3113bf25b6e";
const BASE_URL = `https://v6.exchangerate-api.com/v6/${API_KEY}`;

export default function ConversorDeMoedas() {
  const [currencyCodes, setCurrencyCodes] = useState([]);
  const [moedaOrigem, setMoedaOrigem] = useState('');
  const [moedaDestino, setMoedaDestino] = useState('');
  const [valor, setValor] = useState('');
  const [resultado, setResultado] = useState('');

  // 1) Carrega códigos suportados
  useEffect(() => {
    async function fetchCodes() {
      try {
        const resp = await axios.get(`${BASE_URL}/codes`);
        const codes = resp.data.supported_codes.map(item => item[0]);
        setCurrencyCodes(codes);
        setMoedaOrigem(codes.includes('USD') ? 'USD' : codes[0]);
        setMoedaDestino(codes.includes('BRL') ? 'BRL' : codes[0]);
      } catch (err) {
        console.error("Erro ao buscar códigos:", err);
      }
    }
    fetchCodes();
  }, []);

  // 2) Função completa de obtenção de taxa
  const obterTaxaCambio = async (origem, destino) => {
    // Tenta primeiro no seu backend
    try {
      const respLocal = await axios.get(
        `http://localhost:3000/taxa?origem=${origem}&destino=${destino}`
      );
      const taxaLocal = respLocal.data.taxa;
      if (taxaLocal !== null) {
        setResultado("✅ Usando taxa do banco local");
        return taxaLocal;
      }
    } catch (e) {
      console.warn("Erro ao buscar no banco local:", e.message);
    }

    // Não achou local, chama API externa
    setResultado("❌ Taxa não encontrada localmente. Buscando na API...");
    try {
      const respAPI = await axios.get(`${BASE_URL}/latest/${origem}`);
      const taxas = respAPI.data.conversion_rates;
      const taxaCambio = taxas[destino] ?? null;
      if (taxaCambio !== null) {
        // Salva no backend
        await axios.post('http://localhost:3000/taxa', {
          origem, destino, taxa: taxaCambio
        });
      }
      return taxaCambio;
    } catch (e) {
      console.error("Erro ao buscar na API externa: ", e.message);
      return null;
    }
  };

  // 3) Handler do botão
  const converter = async () => {
    const valNum = parseFloat(valor.replace(',', '.'));
    if (isNaN(valNum)) {
      setResultado("❗️ Preencha o valor corretamente!");
      return;
    }

    const taxa = await obterTaxaCambio(moedaOrigem, moedaDestino);
    if (!taxa) {
      setResultado("❌ Moeda inválida ou erro ao obter taxa.");
      return;
    }

    setResultado(`${valNum} ${moedaOrigem} equivale a ${(valNum * taxa).toFixed(2)} ${moedaDestino}`);
  };

  return (
    <div className="container">
      <h1>Conversor de Moedas</h1>

      <label htmlFor="moedaOrigem">Moeda de origem:</label>
      <select
        id="moedaOrigem"
        value={moedaOrigem}
        onChange={e => setMoedaOrigem(e.target.value)}
      >
        {currencyCodes.map(code => (
          <option key={code} value={code}>{code}</option>
        ))}
      </select>

      <label htmlFor="moedaDestino">Moeda de destino:</label>
      <select
        id="moedaDestino"
        value={moedaDestino}
        onChange={e => setMoedaDestino(e.target.value)}
      >
        {currencyCodes.map(code => (
          <option key={code} value={code}>{code}</option>
        ))}
      </select>

      <label htmlFor="valor">Valor a converter:</label>
      <input
        id="valor"
        placeholder="Ex: 100"
        value={valor}
        onChange={e => setValor(e.target.value)}
      />

      <button onClick={converter}>Converter</button>
      <p id="resultado">{resultado}</p>
    </div>
  );
}
