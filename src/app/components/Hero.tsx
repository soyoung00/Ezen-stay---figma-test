import svgPaths from "../../imports/svg-4qinmibi6a";
import imgHaegaJineunBadaleulNaelyeodaboneunInpinitiPulIIssneunLeogsyeoliBilla2 from "figma:asset/00a707b1abbd05e7847af3c88a24e4f845b3efca.png";
import { imgHaegaJineunBadaleulNaelyeodaboneunInpinitiPulIIssneunLeogsyeoliBilla1 } from "../../imports/svg-xc8ig";

export default function Hero() {
  return (
    <section id="about" className="relative w-full h-[600px] md:h-[860px] mt-[117px]">
      <div
        className="absolute inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat"
        style={{
          maskImage: `url('${imgHaegaJineunBadaleulNaelyeodaboneunInpinitiPulIIssneunLeogsyeoliBilla1}')`,
          maskSize: '100% 100%',
          maskPosition: 'center',
        }}
      >
        <img
          alt="Luxury villa with infinity pool overlooking the ocean at sunset"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          src={imgHaegaJineunBadaleulNaelyeodaboneunInpinitiPulIIssneunLeogsyeoliBilla2}
        />
      </div>
    </section>
  );
}
