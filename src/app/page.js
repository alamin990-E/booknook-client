import BannerSlider from "@/components/Banner";
import { Suspense } from "react";



const Home = () => {
  return (
    <div>
      <Suspense fallback={<div className="mx-auto my-6 h-105 w-full max-w-7xl animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800 sm:h-120 lg:h-135" />}>
        <BannerSlider />
      </Suspense>
    </div>
  );
};

export default Home;
