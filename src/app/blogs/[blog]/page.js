import { notFound } from 'next/navigation'
import React from 'react'

export async function generateMetadata({ params }) {

    const { blog } = await params
    return {
        title: `Blog ${blog}`
    }
}

export default async function blog({ params }) {
    const { blog } = await params
    if (!Number(blog)) {
        notFound()
    }
    return (
        <>
            <h1>{blog} Blog</h1>
        </>
    )
}
