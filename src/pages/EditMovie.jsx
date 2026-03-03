import React, { useEffect } from 'react'
import { useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { getMovie, updateMovie } from '../api/moviesApi'
import { Link } from 'react-router-dom'


const EditMovie = () => {

    const titleRef = useRef()
    const imgRef = useRef()
    const ratRef = useRef()
    const descRef = useRef()

    const [err, setErr] = useState('')

    const nav = useNavigate()
    const { id } = useParams()

    useEffect(() => {
        getMovie(id)
            .then(data => {
                titleRef.current.value = data.title
                imgRef.current.value = data.imgUrl
                ratRef.current.value = data.rating
                descRef.current.value = data.description
            })
            .catch (err => console.log(err))
    }, [id])

    const HandleEdit = async (e) => {
        e.preventDefault()
        setErr('')
        if (!titleRef.current.value || !imgRef.current.value || !ratRef.current.value || !descRef.current.value) {
            setErr('all fields are required')
            return
        }
        const updatedMovie = {
            title: titleRef.current.value,
            imgUrl: imgRef.current.value,
            rating: parseFloat(ratRef.current.value),
            description: descRef.current.value
        }
        updateMovie(id, updatedMovie)
            .then (() => nav('/'))
            .catch (err =>console.log(err))
    }


    return (
        <div className="min-h-screen bg-gray-50 px-6 py-16">
            <div className="mx-auto max-w-xl">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
                        Edit movie
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Update movie details and save your changes
                    </p>
                </div>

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

                    {/* Error */}
                    {err && (
                        <p className="rounded-lg bg-red-50 px-4 py-2 text-sm font-medium text-red-700">
                            {err}
                        </p>
                    )}

                    {/* Actions */}
                    <div className="flex items-center gap-3 pt-2">
                        <input
                            onClick={HandleEdit}
                            type="submit"
                            value="Save changes"
                            className="flex-1 cursor-pointer rounded-full bg-gray-900 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
                        />

                        <Link
                            to="/"
                            className="rounded-full border border-gray-200 px-5 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-100"
                        >
                            Cancel
                        </Link>

                        {/* <button
                            type="button"
                            className="rounded-full border border-gray-200 px-5 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-100"
                        >
                            Cancel
                        </button> */}
                    </div>
                </form>
            </div>
        </div>

    )
}

export default EditMovie