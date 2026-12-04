import { Cta } from '../components/home/Cta'
import { Faq } from '../components/home/Faq'
import { Hero } from '../components/home/Hero'
import { Memberships } from '../components/home/Memberships'
import { Testimonials } from '../components/home/Testimonials'
import { WhyChoose } from '../components/home/WhyChoose'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function Home() {
  useDocumentTitle()

  return (
    <>
      <Hero />
      <WhyChoose />
      <Memberships />
      <Testimonials />
      <Faq />
      <Cta />
    </>
  )
}
