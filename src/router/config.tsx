import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import Blog from "../pages/blog/page";
import UGCContentCostGuide from "../pages/blog/ugc-content-cost-guide-2026/page";
import HowToFindUGCCreator from "../pages/blog/how-to-find-ugc-creator-2026/page";
import UGCCreatorRatesByPlatform from "../pages/blog/ugc-creator-rates-by-platform-2026/page";
import HowToBriefUGCCreator from "../pages/blog/how-to-brief-ugc-creator-2026/page";
import HowToCreateUGCContentThatConverts from "../pages/blog/how-to-create-ugc-content-that-converts/page";
import HowToWorkWithUGCCreator from "../pages/blog/how-to-work-with-ugc-creator/page";
import HowToBecomeAUgcCreator from "../pages/blog/how-to-become-a-ugc-creator/page";
import UgcVsInfluencerMarketing from "../pages/blog/ugc-vs-influencer-marketing/page";
import HowMuchToChargeForUgc from "../pages/blog/how-much-to-charge-for-ugc/page";
import HowToPitchBrandsUgcCreator from "../pages/blog/how-to-pitch-brands-ugc-creator/page";
import HowToBuildAUgcPortfolio from "../pages/blog/how-to-build-a-ugc-portfolio/page";
import WhatEquipmentDoYouNeedForUgcContent from "../pages/blog/what-equipment-do-you-need-for-ugc-content/page";
import UgcUsageRightsAndContracts from "../pages/blog/ugc-usage-rights-and-contracts/page";
import MeasureUgcPerformance from "../pages/blog/measure-ugc-performance/page";
import HowToWriteUgcVideoScript from "../pages/blog/how-to-write-ugc-video-script/page";
import SkincareUgcVideoIdeas from "../pages/blog/skincare-ugc-video-ideas/page";
import UgcInPaidAds from "../pages/blog/ugc-in-paid-ads/page";
import DoYouNeedAFollowingToBeAUgcCreator from "../pages/blog/do-you-need-a-following-to-be-a-ugc-creator/page";
import FoodBeverageUgcVideoIdeas from "../pages/blog/food-beverage-ugc-video-ideas/page";
import FitnessWellnessUgcVideoIdeas from "../pages/blog/fitness-wellness-ugc-video-ideas/page";
import OneProductFiveUgcVideos from "../pages/blog/one-product-five-ugc-videos/page";
import Faq from "../pages/faq/page";
import BeautySkincareUgcCreator from "../pages/beauty-skincare-ugc-creator/page";
import WellnessUgcCreator from "../pages/wellness-ugc-creator/page";
import FashionLifestyleUgcCreator from "../pages/fashion-lifestyle-ugc-creator/page";
import FoodBeverageUgcCreator from "../pages/food-beverage-ugc-creator/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/faq",
    element: <Faq />,
  },
  {
    path: "/beauty-skincare-ugc-creator",
    element: <BeautySkincareUgcCreator />,
  },
  {
    path: "/wellness-ugc-creator",
    element: <WellnessUgcCreator />,
  },
  {
    path: "/fashion-lifestyle-ugc-creator",
    element: <FashionLifestyleUgcCreator />,
  },
  {
    path: "/food-beverage-ugc-creator",
    element: <FoodBeverageUgcCreator />,
  },
  {
    path: "/blog",
    element: <Blog />,
  },
  {
    path: "/blog/ugc-content-cost-guide-2026",
    element: <UGCContentCostGuide />,
  },
  {
    path: "/blog/how-to-find-ugc-creator-2026",
    element: <HowToFindUGCCreator />,
  },
  {
    path: "/blog/ugc-creator-rates-by-platform-2026",
    element: <UGCCreatorRatesByPlatform />,
  },
  {
    path: "/blog/how-to-brief-ugc-creator-2026",
    element: <HowToBriefUGCCreator />,
  },
  {
    path: "/blog/how-to-create-ugc-content-that-converts",
    element: <HowToCreateUGCContentThatConverts />,
  },
  {
    path: "/blog/how-to-work-with-ugc-creator",
    element: <HowToWorkWithUGCCreator />,
  },
  {
    path: "/blog/how-to-become-a-ugc-creator",
    element: <HowToBecomeAUgcCreator />,
  },
  {
    path: "/blog/ugc-vs-influencer-marketing",
    element: <UgcVsInfluencerMarketing />,
  },
  {
    path: "/blog/how-much-to-charge-for-ugc",
    element: <HowMuchToChargeForUgc />,
  },
  {
    path: "/blog/how-to-pitch-brands-ugc-creator",
    element: <HowToPitchBrandsUgcCreator />,
  },
  {
    path: "/blog/how-to-build-a-ugc-portfolio",
    element: <HowToBuildAUgcPortfolio />,
  },
  {
    path: "/blog/what-equipment-do-you-need-for-ugc-content",
    element: <WhatEquipmentDoYouNeedForUgcContent />,
  },
  {
    path: "/blog/ugc-usage-rights-and-contracts",
    element: <UgcUsageRightsAndContracts />,
  },
  {
    path: "/blog/measure-ugc-performance",
    element: <MeasureUgcPerformance />,
  },
  {
    path: "/blog/how-to-write-ugc-video-script",
    element: <HowToWriteUgcVideoScript />,
  },
  {
    path: "/blog/skincare-ugc-video-ideas",
    element: <SkincareUgcVideoIdeas />,
  },
  {
    path: "/blog/ugc-in-paid-ads",
    element: <UgcInPaidAds />,
  },
  {
    path: "/blog/do-you-need-a-following-to-be-a-ugc-creator",
    element: <DoYouNeedAFollowingToBeAUgcCreator />,
  },
  {
    path: "/blog/food-beverage-ugc-video-ideas",
    element: <FoodBeverageUgcVideoIdeas />,
  },
  {
    path: "/blog/fitness-wellness-ugc-video-ideas",
    element: <FitnessWellnessUgcVideoIdeas />,
  },
  {
    path: "/blog/one-product-five-ugc-videos",
    element: <OneProductFiveUgcVideos />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;