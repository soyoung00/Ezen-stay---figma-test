import svgPaths from "../../imports/svg-4qinmibi6a";
import imgGaEulUiGyeongboggungHangug from "figma:asset/e9f597a2a944aa2ba17b0db74730e9ac73be49bc.png";
import { imgFrame7359 } from "../../imports/svg-xc8ig";

export default function TourSpot() {
  return (
    <section id="tour" className="relative w-full py-16 md:py-24 bg-[#222]">
      <div className="max-w-[1920px] mx-auto px-4 md:px-[77px]">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-0">
          {/* Tour Image */}
          <div className="relative w-full lg:w-[calc(100%-395px)] h-[400px] md:h-[600px] lg:h-[860px] overflow-hidden">
            <div
              className="absolute inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat"
              style={{
                maskImage: `url('${imgFrame7359}')`,
                maskSize: '100% 100%',
                maskPosition: 'center',
              }}
            >
              <img
                alt="Autumn view of Gyeongbokgung Palace in Korea"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                src={imgGaEulUiGyeongboggungHangug}
              />
            </div>

            {/* View More Button */}
            <button className="absolute bottom-8 right-8 flex items-center gap-[11px] group hover:opacity-80 transition-opacity z-10">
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

          {/* Tour Info Box */}
          <div className="bg-white w-full lg:w-[395px] h-auto lg:h-[395px] p-8 md:p-[65px] flex flex-col justify-center lg:absolute lg:right-[77px] lg:bottom-0">
            <div className="flex flex-col gap-[50px] tracking-[-1px]">
              <div className="flex flex-col gap-[22px]">
                <p className="font-['Montserrat:Bold',sans-serif] font-bold text-[20px] text-black">
                  TOUR SPOT
                </p>
                <p className="font-['Montserrat:Bold','Noto_Sans_KR:Bold',sans-serif] font-bold text-[20px] text-black">
                  머무름 다음에 만나는 작은 여행
                </p>
              </div>
              <div className="font-['Montserrat:Regular','Noto_Sans_KR:Regular',sans-serif] font-normal text-[16px] text-[#383838]">
                <p className="mb-0">머무름의 끝에서 자연스럽게</p>
                <p>이어지는 곳에서 색다른 여행을 즐겨보세요.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
