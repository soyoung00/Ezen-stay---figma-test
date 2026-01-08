import svgPaths from "../../imports/svg-4qinmibi6a";
import imgAleumdaunBangEIssneunHyeondaejeogInSeupaSenteo1 from "figma:asset/336b343d811d18c22bf9afa1cd164ddd34104236.png";
import { imgFrame7357 } from "../../imports/svg-xc8ig";

export default function PrivateSpa() {
  return (
    <section className="relative w-full py-16 md:py-24 bg-[#222]">
      <div className="max-w-[1920px] mx-auto px-4 md:px-[77px]">
        <div className="relative">
          {/* Text Content */}
          <div className="flex flex-col gap-[29px] text-white mb-8 md:mb-12 z-10 relative">
            <div className="font-['Montserrat:Regular','Noto_Sans_KR:Regular',sans-serif] font-normal leading-[25px] text-[16px] tracking-[-1px]">
              <p className="mb-0">우리 가족만 즐길 수 있는 프라이빗한 스파 공간,</p>
              <p>조용한 공간에서 피로를 풀어보세요.</p>
            </div>
            <p className="font-['Montserrat:Bold',sans-serif] font-bold text-[40px] md:text-[75px] tracking-[-1px]">
              Private SPA
            </p>
          </div>

          {/* Image with Overlay */}
          <div className="relative w-full h-[400px] md:h-[534px] overflow-hidden rounded-lg">
            <div
              className="absolute inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat"
              style={{
                maskImage: `url('${imgFrame7357}')`,
                maskSize: '100% 100%',
                maskPosition: 'center',
              }}
            >
              <img
                alt="Modern spa center with beautiful rooms"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                src={imgAleumdaunBangEIssneunHyeondaejeogInSeupaSenteo1}
              />
              <div className="absolute inset-0 bg-black bg-opacity-50" />
            </div>

            {/* View More Button */}
            <button className="absolute bottom-8 right-8 flex items-center gap-[11px] group hover:opacity-80 transition-opacity">
              <p className="font-['Montserrat:Medium',sans-serif] font-medium text-[16px] text-white tracking-[-1px]">
                View more
              </p>
              <div className="relative w-[33px] h-[11px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 35.6302 12.7474">
                  <path d={svgPaths.pb60a180} stroke="white" strokeWidth="2" />
                </svg>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
