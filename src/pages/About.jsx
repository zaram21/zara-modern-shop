import React from 'react'
import PageTransition from '../components/PageTransition'

function About() {
  return (
    <PageTransition>
      <section className='pt-24 px-8 max-w-2xl mx-auto'>
        <h1 className='text-3xl font-heading mb-4'>About ZARA</h1>
        <p className='text-lg leading-relaxed'>
          ZARA Luxury Edition is a minimalist and modern online store built
          with React, TailwindCSS, and Framer Motion. This is a demo
          showcase of smooth animations and premium UI for a fictional brand.
        </p>
      </section>
    </PageTransition>
  )
}

export default About