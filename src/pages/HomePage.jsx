import Rail from '../components/Rail'
import Marquee from '../components/Marquee'
import NewIn from '../components/NewIn'
import Categories from '../components/Categories'
import ColourStudio from '../components/ColourStudio'
import About from '../components/About'
import Newsletter from '../components/Newsletter'
import Outro from '../components/Outro'
import { railItems } from '../data/products'

export default function HomePage() {
  return (
    <>
      {/* first screen: the rail from the reference */}
      <div className="store-screen">
        <Rail items={railItems} />
        <Marquee />
      </div>
      <NewIn />
      <Categories />
      <ColourStudio />
      <About />
      <Newsletter />
      <Outro items={railItems} />
    </>
  )
}
