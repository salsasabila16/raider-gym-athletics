import { Cta } from '../components/home/Cta'
import { Faq } from '../components/home/Faq'
import { Hero } from '../components/home/Hero'
import { Marquee } from '../components/home/Marquee'
import { Memberships } from '../components/home/Memberships'
import { Testimonials } from '../components/home/Testimonials'
import { WhyChoose } from '../components/home/WhyChoose'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function Home() {
  useDocumentTitle()

  return (
    <>
      <Hero />
      <Marquee />
      <WhyChoose />
      <Memberships />
      <Testimonials />
      <Faq />
      <Cta />
    </>
  )
}
