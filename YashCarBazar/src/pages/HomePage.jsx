import Hero from '../components/Hero/Hero'
import ShowroomGallery from '../components/ShowroomGallery/ShowroomGallery'
import FeaturedCars from '../components/FeaturedCars/FeaturedCars'
import VideoSection from '../components/VideoSection/VideoSection'
import WhyChooseUs from '../components/WhyChooseUs/WhyChooseUs'
import OwnerSection from '../components/OwnerSection/OwnerSection'
import PopularBrands from '../components/PopularBrands/PopularBrands'
import FinanceSection from '../components/FinanceSection/FinanceSection'
import SellExchange from '../components/SellExchange/SellExchange'
import Testimonials from '../components/Testimonials/Testimonials'
import HowItWorks from '../components/HowItWorks/HowItWorks'
import ConnectWithUs from '../components/ConnectWithUs/ConnectWithUs'
import VisitShowroom from '../components/VisitShowroom/VisitShowroom'
import FAQ from '../components/FAQ/FAQ'

const HomePage = () => {
  return (
    <>
      <Hero />
      <ShowroomGallery />
      <FeaturedCars />
      <VideoSection />
      <WhyChooseUs />
      <OwnerSection />
      <PopularBrands />
      <FinanceSection />
      <SellExchange />
      <Testimonials />
      <HowItWorks />
      <ConnectWithUs />
      <VisitShowroom />
      <FAQ />
    </>
  )
}

export default HomePage
