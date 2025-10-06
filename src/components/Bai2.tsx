import React, { useState, useEffect } from 'react';
import axios from 'axios';

const QuyDoiTienTe = () => {
  const [baseCurrency, setBaseCurrency] = useState('USD');
  const [targetCurrency, setTargetCurrency] = useState('VND');
  const [amount, setAmount] = useState(1);
  const [rates, setRates] = useState<Record<string, number>>({});
  const [result, setResult] = useState<number | null>(null);

  const currencyOptions = ['USD', 'EUR', 'VND', 'JPY', 'GBP', 'AUD', 'CNY'];

  useEffect(() => {
    axios
      .get(`https://open.er-api.com/v6/latest/${baseCurrency}`)
      .then((res) => setRates(res.data.rates))
      .catch((err) => console.error('Lỗi khi lấy dữ liệu tỉ giá:', err));
  }, [baseCurrency]);

  const handleConvert = () => {
    const rate = rates[targetCurrency];
    if (rate) {
      setResult(amount * rate);
    } else {
      setResult(null);
    }
  };

  return (
    <div>
        <h2>Quy đổi tiền tệ</h2>
        <div style={{
            display:"flex",
            gap:"20px"
        }}>
            <label>Đơn vị gốc:</label>
            <select value={baseCurrency} onChange={(e) => setBaseCurrency(e.target.value)}>
                {currencyOptions.map((cur) => (
                <option key={cur} value={cur}>{cur}</option>
            ))}
            </select>
            <label>Đơn vị đích:</label>
            <select value={targetCurrency} onChange={(e) => setTargetCurrency(e.target.value)}>
                {currencyOptions.map((cur) => (
                <option key={cur} value={cur}>{cur}</option>
            ))}
            </select>
            <label>Số tiền:</label>
            <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
            />

            <button onClick={handleConvert}>Quy đổi</button>
        </div>
    {result !== null && (
        <p>
            {amount} {baseCurrency} = <strong>{result.toFixed(2)} {targetCurrency}</strong>
        </p>
    )}
    </div>
  );
};

const Bai2 = () => {
    return(
        <div className="container">
            <QuyDoiTienTe/>
        </div>
    )
}

export default Bai2;
