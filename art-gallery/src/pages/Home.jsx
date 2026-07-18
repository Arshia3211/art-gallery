import Hero from '../sections/Hero.jsx'
import FeaturedArtworks from '../sections/FeaturedArtworks.jsx'
import Categories from '../sections/Categories.jsx'
import ExhibitionRoom from '../sections/ExhibitionRoom.jsx'
import Artists from '../sections/Artists.jsx'
import Timeline from '../sections/Timeline.jsx'
import Testimonials from '../sections/Testimonials.jsx'
import FAQ from '../sections/FAQ.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedArtworks />
      <Categories />
      <ExhibitionRoom />
      <Artists />
      <Timeline />
      <Testimonials />
      <FAQ />
    </>
  )
}
