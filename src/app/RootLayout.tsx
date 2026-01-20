import { Outlet} from "react-router-dom";
import {
  LocationAndReg,
  NewsletterSection,
  SecondHeader,
  ThirdHeader
} from "../widgets";


export const RootLayout = () => {

  return (
    <div>
      <LocationAndReg />
      <SecondHeader />
      <ThirdHeader/>
      <main>
        <Outlet />
      </main>
      <NewsletterSection/>

    </div>
  )
}