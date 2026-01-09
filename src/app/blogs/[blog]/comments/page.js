import React from 'react'

export default async function blog({ params }) {
    const { blog } = await params
    return (
        <>
            <h1>All Comments on {blog}</h1>
        </>
    )
}
