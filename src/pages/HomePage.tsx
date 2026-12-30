import { Contact, Footer } from '../components/Contact'
import { Experience } from '../components/Experience'
import { Hero } from '../components/Hero'
import { Stack } from '../components/Stack'
import { Work } from '../components/Work'

export function HomePage() {
  return (
    <>
      <Hero />
      <Work />
      <Stack />
      <Experience />
      <Contact />
      <Footer />
    </>
  )
}
