import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Link } from 'react-router-dom';
interface Country {
  flags: {png:string};
  name: {common:string, "official": string;};
  population: number;
  region: string;
  capital: string[];
  subregion: string;
  currencies: {
    [currencyCode: string]: {
      name: string;
      symbol: string;
    };
  };
  languages: {
    [langCode: string]: string;
  };
}
const DanhSachQuocGia = () => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    axios
      .get('https://restcountries.com/v3.1/all?fields=name,flags,population,region,subregion,capital,currencies,languages')
      .then((res) => setCountries(res.data))
      .catch((err) => console.error(err));
  }, []);

  const filtered = countries.filter((c) =>
    c.name.common.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{
      padding: "20px"
    }}>
      <input style={{
        marginBottom:"12px"
      }}
        type="text"
        placeholder="Tìm kiếm quốc gia..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
        {filtered.map((country) => (
          <div key={country.name.common} style={{ border: '1px solid #ccc', padding: '10px' }}>
            <img src={country.flags.png} alt="flag" width="100" />
            <h3>{country.name.common}</h3>
            <p>Khu vực: {country.region}</p>
            <p>Dân số: {country.population.toLocaleString()}</p>
            <Link to={`/Bai1/${country.name.common}`}>Xem chi tiết</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

  const ChiTietQuocGia = () => {
  const { name } = useParams();
  const [country, setCountry] = useState<any>(null);

  useEffect(() => {
    axios
      .get(`https://restcountries.com/v3.1/name/${name}?fullText=true`)
      .then((res) => setCountry(res.data[0]))
      .catch((err) => console.error(err));
  }, [name]);

  if (!country) return <p>Đang tải...</p>;

  return (
    <div className="container">
      <div style={{
      padding: "20px",
      }}>
      <h2>Chi tiết: {country.name.common}</h2>
      <div style={{
        display:"flex",
        gap:"20px",
        alignItems: "flex-start"
      }}>
        <div>
          <img src={country.flags.png} alt="flag" width="150" />
        </div>
        <div style={{
          flex:"1 1 0%"
        }}>
          <p><b>Tên chính thức: </b>{country.name.official}</p>
          <p><b>Vùng:</b> {country.region}</p>
          <p><b>Vùng con:</b> {country.subregion}</p>
          <p><b>Thủ đô: </b>{country.capital?.[0]}</p>
          <p><b>Dân số: </b>{country.population.toLocaleString()}</p>
          <p><b>Diện tích: </b>{country.area} km²</p>
          <p><b>Ngôn ngữ: </b>{country.languages && Object.values(country.languages).join(', ')}</p>
          <p><b>Tiền tệ: </b>{country.currencies && Object.values(country.currencies).map((c:any) => `${c.name} (${c.symbol})`).join(', ')}</p>
          <a href='/Bai1'>Quay lại</a>
        </div>
      </div>
      </div>
    </div>
  );
};

const Bai1 = () => {
  return(
    <div className="container">
      <DanhSachQuocGia />
    </div>
  )
}

export {Bai1,ChiTietQuocGia};