import { useEffect, useState } from "react";

import GalaxyBackground from "./components/GalaxyBackground";
import LoadingScreen from "./components/LoadingScreen";
import Hero from "./components/Hero";
import MusicPlayer from "./components/PremiumMusicPlayer";

import StorySection from "./components/StorySection";
import PhotoShowcaseOne from "./components/PhotoShowcaseOne";
import PhotoShowcaseTwo from "./components/PhotoShowcaseTwo";
import FloatingStars from "./components/FloatingStars";
import FallingPetals from "./components/FallingPetals";
import MagicYears from "./components/MagicYears";

import AmazingReasons from "./components/AmazingReasons";
import LuxuryDivider from "./components/LuxuryDivider";
import MagicEnvelope from "./components/MagicEnvelope";
import MemoryWall from "./components/MemoryWall";
import WishesTree from "./components/WishesTree";
import KarunaConstellation from "./components/KarunaConstellation";
import HeartGarden from "./components/HeartGarden";
import RosesCelebration from "./components/RosesCelebration";
import AchievementAwards from "./components/AchievementAwards";
import SecretGiftBoxes from "./components/SecretGiftBoxes";
import BirthdayCake from "./components/BirthdayCake";
import FireworksFestival from "./components/FireworksFestival";
import SecretEnding from "./components/SecretEnding";
import SmoothScroll from "./components/SmoothScroll";
import PremiumGalaxy from "./components/PremiumGalaxy";
import MouseGlow from "./components/MouseGlow";


import ScrollProgress from "./components/ScrollProgress";

export default function App() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }

        return prev + 1;
      });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <GalaxyBackground />

      <FloatingStars />
      <FallingPetals />

      

      {progress < 100 && (
        <LoadingScreen progress={progress} />
      )}

      <MusicPlayer />

      <Hero />

      <StorySection />

      <PhotoShowcaseOne />

      <PhotoShowcaseTwo />
 

<MagicYears />

<AmazingReasons />
<FloatingStars />
<LuxuryDivider />
<MagicEnvelope />

<MemoryWall />

<WishesTree />

<KarunaConstellation />
<HeartGarden />

<RosesCelebration />

<AchievementAwards />

<SecretGiftBoxes />

<BirthdayCake />

<FireworksFestival />

<SecretEnding />
<SmoothScroll />

<PremiumGalaxy />

<MouseGlow />


<ScrollProgress />


    </>
  );
}