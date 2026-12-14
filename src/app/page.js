import BannerSlider from "@/components/Banner";
import HowToBorrow from "@/components/HowToBorrow";
import LoadingSpinner from "@/components/Loading";
import NewArrivals from "@/components/NewArrivals";
import OurMission from "@/components/OurMission";
import { Suspense } from "react";

export const metadata = {
  title: "BookNook | Home",
};

const Home = () => {
  return (
    <div>
      <BannerSlider></BannerSlider>

      <Suspense
        fallback={
          <div>
            <LoadingSpinner text="Loading New Books...." />
          </div>
        }
      >
       <NewArrivals></NewArrivals>
      </Suspense>

      <OurMission></OurMission>
      <HowToBorrow></HowToBorrow>
    </div>
  );
};

export default Home;
