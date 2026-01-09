import Link from 'next/link'
import React from 'react'

export const metadata = {
    title: 'About'
}

export default function about() {
    return (
        <>
            <h1>About page.</h1>
            <Link href={'/'}>Home</Link>{" "}
            <Link href={'/service'}>Services</Link>
        </>
    )
}
