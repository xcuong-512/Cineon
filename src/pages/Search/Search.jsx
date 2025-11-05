import React, { useEffect, useState } from 'react'
import './Search.css'
import { Link, useLocation } from 'react-router-dom'

const options = {
    method: 'GET',
    headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5MDBjNzIxOGQ2NGMzODY5N2JhMWYwMjBiYjMyYjgzYSIsIm5iZiI6MTc2MjI5MzU4My41NjksInN1YiI6IjY5MGE3NzRmMzMwODc0ZjVkZTRiY2Q2MSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.rJvku5Ai6Y_jYZvQ51fZ-BytECC-ixA3JOwKLCLyOZY'
    }
};

const Search = () => {
    const [results, setResults] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const { search } = useLocation()
    const params = new URLSearchParams(search)
    const query = params.get('q') || ''

    useEffect(() => {
        if (!query) {
            setResults([])
            return
        }
        setLoading(true)
        setError(null)
        fetch(`https://api.themoviedb.org/3/search/movie?language=en-US&query=${encodeURIComponent(query)}&page=1`, options)
            .then(res => res.json())
            .then(data => setResults(data.results || []))
            .catch(() => setError('Lỗi khi tìm kiếm'))
            .finally(() => setLoading(false))
    }, [query])

    return (
        <div className="search-page">
            <div className="container">
                <h2>Kết quả tìm kiếm cho "{query}"</h2>

                {loading && <p>Đang tải...</p>}
                {error && <p className="error">{error}</p>}

                {!loading && !error && results.length === 0 && (
                    <p>Không tìm thấy kết quả.</p>
                )}

                <div className="search-results">
                    {results.map((movie) => (
                        <Link to={`/player/${movie.id}`} className="search-card" key={movie.id}>
                            {movie.backdrop_path ? (
                                <img src={`https://image.tmdb.org/t/p/w500${movie.backdrop_path}`} alt={movie.title} />
                            ) : (
                                <div className="placeholder">No Image</div>
                            )}
                            <p>{movie.title || movie.original_title}</p>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Search
