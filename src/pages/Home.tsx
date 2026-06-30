import { useEffect } from 'react'
import HeroBanner from '../components/home/HeroBanner'
import ServicePromises from '../components/home/ServicePromises'
import FactoryIntro from '../components/home/FactoryIntro'
import ProductNav from '../components/home/ProductNav'
import CoreAdvantages from '../components/home/CoreAdvantages'
import CustomizationProcess from '../components/home/CustomizationProcess'
import CrossBorder from '../components/home/CrossBorder'
import Certificates from '../components/home/Certificates'
import Partners from '../components/home/Partners'
import BuyerNotice from '../components/home/BuyerNotice'
import CustomerService from '../components/home/CustomerService'

export default function Home() {
  useEffect(() => {
    document.title = '国塑橡塑制品（宁波）有限公司 - 塑料堵头|螺纹塞|法兰盖|硅胶盖塞源头工厂'
  }, [])

  return (
    <>
      <HeroBanner />
      <ServicePromises />
      <FactoryIntro />
      <ProductNav />
      <CoreAdvantages />
      <CustomizationProcess />
      <CrossBorder />
      <Certificates />
      <Partners />
      <BuyerNotice />
      <CustomerService />
    </>
  )
}
