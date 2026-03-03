import React, { useEffect, useState } from 'react'
import { deleteMovie, getMovies } from '../api/moviesApi'
import { Link } from 'react-router';

const Movies = () => {
    const [movies, setMovies] = useState([]);

    useEffect(() => {
        getMovies()
            .then((data) => setMovies(data))
            .catch((err) => console.log(err));
    }, []);

    const handleDelete = (id) => {
        deleteMovie(id)
            .then(() => setMovies(movies.filter(m => m.id != id)))
            .catch(err => console.log(err))
    }

    return (
        <div>
            <section className="bg-gray-50 px-6 py-12">
                <div className="mx-auto max-w-7xl">
                    {/* Page title */}
                    <div className="mb-10 flex items-center justify-between">
                        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900">
                            Movies
                        </h1>

                        <Link
                            to="/add"
                            className="text-sm font-medium text-gray-600 underline underline-offset-4 transition hover:text-gray-900"
                        >
                            + Add movie
                        </Link>
                    </div>

                    {/* Movies grid */}
                    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                        {movies.map((m) => (
                            <div
                                key={m.id}
                                className="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-md"
                            >
                                {/* Clickable Poster */}
                                <Link to={`/movie/${m.id}`} className="block">
                                    <div className="aspect-2/3 overflow-hidden bg-gray-100">
                                        <img
                                            src={m.imgUrl}
                                            alt={m.title}
                                            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                                        />
                                    </div>
                                </Link>

                                {/* Content */}
                                <div className="p-4">
                                    <p className="text-lg font-semibold text-gray-900 line-clamp-1">
                                        {m.title}
                                    </p>

                                    <p className="mt-1 text-sm text-gray-600 line-clamp-2">
                                        {m.description}
                                    </p>

                                    <div className="mt-3 flex items-center justify-between">
                                        <span className="text-sm font-medium text-gray-500">
                                            Rating
                                        </span>
                                        <span className="rounded-full bg-gray-900 px-3 py-1 text-xs font-semibold text-white">
                                            {m.rating}
                                        </span>
                                    </div>

                                    <div className='flex space-x-2 justify-center'>
                                        <Link
                                            to={`/edit/${m.id}`}
                                            className="mt-4 inline-block rounded-full bg-gray-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-gray-800"
                                        >
                                            Edit
                                        </Link>

                                        <button onClick={() => handleDelete(m.id)} className='mt-4 inline-block rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-black transition hover:bg-gray-800'>DELETE</button>
                                    </div>


                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}


export default Movies