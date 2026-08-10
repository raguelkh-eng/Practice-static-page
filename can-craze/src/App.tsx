import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BrandSection from './components/BrandSection'
import Footer from './components/Footer'
import { brandSections } from './data/products'

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />

      {brandSections.map((section) => (
        <BrandSection key={section.id} section={section} />
      ))}

      <Footer />
    </div>
  )
}
