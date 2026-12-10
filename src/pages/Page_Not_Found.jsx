import React from 'react'
import { Link } from 'react-router-dom'

const Page_Not_Found = () => {
  return (
    <section className='relative z-10 flex min-h-[70vh] flex-col items-center justify-center px-6 pt-24 text-center'>
      <p className='font-hand text-7xl font-bold text-terra'>404</p>
      <h1 className='mt-2 text-3xl font-extrabold text-ink'>Lost the thread?</h1>
      <p className='mt-2 text-ink-soft'>This page doesn't exist.</p>
      <Link to='/' className='mt-8 rounded-full bg-ink px-6 py-3 font-semibold text-paper transition hover:bg-terra'>
        Back home
      </Link>
    </section>
  )
}

export default Page_Not_Found
