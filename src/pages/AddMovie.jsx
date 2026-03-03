import React, { useRef, useState } from 'react'
import { addMovie } from '../api/moviesApi'
import { useNavigate } from 'react-router'

const AddMovie = () => {

    const titleRef = useRef()
    const imgRef = useRef()
    const ratRef = useRef()
    const descRef = useRef()

    const [err, setErr] = useState('')

    const nav = useNavigate()

    const handleAdd = async (e) => {
        e.preventDefault()
        setErr('')
        if (!titleRef.current.value || !imgRef.current.value || !ratRef.current.value || !descRef.current.value) {
            setErr('all fields are required')
            return
        }
        const newMovie = {
            title: titleRef.current.value,
            imgUrl: imgRef.current.value,
            rating: parseFloat(ratRef.current.value),
            description: descRef.current.value
        }
        addMovie(newMovie)
            .then(data => {
                console.log('Movie added:', data)
                nav('/')
            })
            .catch(err => {
                console.log(err)
                setErr('Failed to add movie')
            })
    }

    return (
        <div className="min-h-screen bg-gray-50 px-6 py-16">
            <div className="mx-auto max-w-xl">
                {/* Header */}
                <h1 className="mb-8 text-3xl font-extrabold tracking-tight text-gray-900">
                    Add new movie
                </h1>

                {/* Form */}
                <form className="space-y-5 rounded-2xl bg-white p-8 shadow-sm">
                    <input
                        type="text"
                        placeholder="Title"
                        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:border-gray-900 focus:outline-none"
                        ref={titleRef}
                    />

                    <input
                        type="text"
                        placeholder="Image URL"
                        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:border-gray-900 focus:outline-none"
                        ref={imgRef}
                    />

                    <input
                        type="number"
                        step="0.1"
                        placeholder="Rating (0-10)"
                        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:border-gray-900 focus:outline-none"
                        ref={ratRef}
                    />

                    <textarea
                        placeholder="Description"
                        rows={4}
                        className="w-full resize-none rounded-lg border border-gray-200 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:border-gray-900 focus:outline-none"
                        ref={descRef}
                    />

                    {err && (
                        <p className="rounded-lg bg-red-50 px-4 py-2 text-sm font-medium text-red-700">
                            {err}
                        </p>
                    )}



                    <input
                        onClick={handleAdd}
                        type="submit"
                        value="Add movie"
                        className="w-full cursor-pointer rounded-full bg-gray-900 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
                    />
                </form>
            </div>
        </div>

    )
}

export default AddMovie