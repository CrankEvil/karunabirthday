import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function StorySection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements =
      containerRef.current?.querySelectorAll(".story-line");

    elements?.forEach((el) => {
      gsap.fromTo(
        el,
        {
          opacity: 0,
          y: 100,
        },
        {
          opacity: 1,
          y: 0,
          duration: 2,
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
          },
        }
      );
    });
  }, []);

  return (
    <section
      ref={containerRef}
      className="min-h-screen flex flex-col items-center justify-center px-8 py-40"
    >
      <div className="space-y-40 text-center">

        <h2 className="story-line text-5xl md:text-7xl">
          There are billions of stars.
        </h2>

        <h2 className="story-line text-5xl md:text-7xl">
          There are billions of people.
        </h2>

        <h2 className="story-line text-5xl md:text-7xl">
          There are billions of stories.
        </h2>

        <div className="story-line py-32">
          <p className="text-2xl text-pink-200 mb-8">
            But only one...
          </p>

          <h1 className="title-font text-8xl md:text-[180px] text-gradient">
            KARUNA
          </h1>
        </div>

      </div>
    </section>
  );
}