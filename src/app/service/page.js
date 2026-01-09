import Link from 'next/link'
import React from 'react'
export const metadata = {
    title: 'Services'
}
export default function service() {
    return (
        <>
            <h1>All Service.</h1>
            <p>
                <Link href={'/service/web-dev'}>Web Development</Link>{" "}
            </p>
            <p>
                <Link href={'/service/app-dev'}>App Development</Link>
            </p>
        </>
    )
}