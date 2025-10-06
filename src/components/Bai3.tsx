import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Link } from 'react-router-dom';

interface Movie {
  Title: string;
  Year: string;
  Poster: string;
  imdbID: string;
  Genre: string;
  Actors: string;
  Plot: string;
}

const TimKiemPhim = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Movie[]>([]);

  const searchMovies = () => {
    axios
      .get(`https://www.omdbapi.com/?apikey=thewdb&s=${query}`)
      .then((res) => {
        if (res.data.Search) {
          setResults(res.data.Search);
        } else {
          setResults([]);
        }
      })
      .catch((err) => console.error(err));
  };

  return (
    <div>
      <h2>Tìm kiếm phim</h2>
      <input
        type="text"
        placeholder="Nhập tên phim..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={searchMovies}>Tìm</button>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
        {results.map((movie) => (
          <div key={movie.imdbID} style={{ border: '1px solid #ccc', padding: '10px' }}>
            <img src={movie.Poster} alt="poster" width="100%" height="300px" />
            <h4>{movie.Title}</h4>
            <p>{movie.Year}</p>
            <Link to={`/Bai3/${movie.imdbID}`}>Xem chi tiết</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

const ChiTietPhim = () => {
  const { imdbID } = useParams();
  const [movie, setMovie] = useState<any>(null);

  useEffect(() => {
    axios
      .get(`https://www.omdbapi.com/?apikey=thewdb&i=${imdbID}&plot=full`)
      .then((res) => setMovie(res.data))
      .catch((err) => console.error(err));
  }, [imdbID]);

  if (!movie) return <p>Đang tải...</p>;

  return (
    <div className="container">
    <a href="/Bai3">Quay lại danh sách</a>
      <h2>{movie.Title}</h2>
      <div style={{
        display:"flex",
        gap: "20px"
      }}>
        <img src={movie.Poster} alt="poster" width="300" />
        <div>
            <p><strong>Năm:</strong> {movie.Year}</p>
            <p><strong>Thể loại:</strong> {movie.Genre}</p>
            <p><strong>Diễn viên:</strong> {movie.Actors}</p>
            <p><strong>Nội dung:</strong> {movie.Plot}</p>
        </div>
        
      </div>
      
    </div>
  );
};

const Bai3 = () => {
    return(
        <div className="container">
            <TimKiemPhim />
        </div>
    )
}
export {Bai3, ChiTietPhim};