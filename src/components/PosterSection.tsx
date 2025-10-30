import { useRef } from "react";
import { SpreadPoster } from "./SpreadItem";
import img1 from "../assets/images/photo1.png";
import img2 from "../assets/images/photo2.png";
import img3 from "../assets/images/photo3.png";
import img4 from "../assets/images/photo4.png";
import img5 from "../assets/images/photo5.png";
import img6 from "../assets/images/photo6.png";
import img7 from "../assets/images/photo7.png";
import img8 from "../assets/images/photo8.png";

export default function PosterSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const posters = [img1, img2, img3, img4, img5, img6, img7, img8];

  return (
    <section className="relative overflow-x-hidden">
      <div
        ref={scrollRef}
        className="h-screen overflow-y-auto overflow-x-hidden snap-y snap-mandatory"
        style={{ scrollBehavior: "smooth" }}
      >
        {/* Top spacer */}
        <div className="h-screen snap-start" />

        {/* Sticky container */}
        <div className="sticky top-0 h-screen overflow-hidden">
          <div className="relative h-full w-full flex items-center justify-center">
            {posters.map((src, i) => (
              <SpreadPoster
                key={i}
                src={src}
                index={i}
                scrollRef={scrollRef}
              />
            ))}
          </div>
        </div>

        {/* Bottom spacer */}
        <div className="h-screen snap-start" />
      </div>
    </section>
  );
}