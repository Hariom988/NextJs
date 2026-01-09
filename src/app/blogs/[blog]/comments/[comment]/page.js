import React from 'react'

export default async function comment({ params }) {
    const { blog, comment } = await params
    return (
        <>
            <h1>Comment No. {comment} of {blog} page.</h1>
        </>
    )
}
