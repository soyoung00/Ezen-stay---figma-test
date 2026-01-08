import svgPaths from "../../imports/svg-4qinmibi6a";

export default function Footer() {
  return (
    <footer id="community" className="bg-[#222] py-16 md:py-24 px-4 md:px-[77px]">
      <div className="max-w-[1920px] mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-12">
          {/* Contact Information */}
          <div className="flex flex-col gap-[55px] text-white max-w-full md:max-w-[479px]">
            <p className="font-['Montserrat:Bold',sans-serif] font-bold text-[20px] tracking-[-1px]">
              EZEN STAY
            </p>

            <div className="font-['Montserrat:Regular','Noto_Sans_KR:Regular',sans-serif] font-normal text-[20px] leading-[32px] flex flex-col gap-3">
              <p>경기도 가평군 가평읍 경반안로 357-187 (경반리 583-34)</p>
              <p>고객센터 1544-1678 | 이메일 ezan@gmail.com</p>
            </div>

            <p className="font-['Montserrat:Regular',sans-serif] font-normal text-[20px] leading-[32px]">
              @Park so young
            </p>
          </div>

          {/* Social Media Icons */}
          <div className="flex md:flex-col gap-4 md:gap-[13px]">
            {/* Facebook */}
            <a
              href="#"
              className="w-[30px] h-[30px] hover:opacity-80 transition-opacity"
              aria-label="Facebook"
            >
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
                <g clipPath="url(#clip0_1_758)">
                  <path d={svgPaths.p20712800} fill="white" />
                </g>
                <defs>
                  <clipPath id="clip0_1_758">
                    <rect fill="white" height="30" width="30" />
                  </clipPath>
                </defs>
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="#"
              className="w-[30px] h-[30px] hover:opacity-80 transition-opacity"
              aria-label="Instagram"
            >
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
                <g>
                  <path
                    clipRule="evenodd"
                    d={svgPaths.p319ebe00}
                    fill="white"
                    fillRule="evenodd"
                  />
                  <circle cx="15" cy="15" r="14" stroke="white" strokeWidth="2" />
                </g>
              </svg>
            </a>

            {/* Naver */}
            <a
              href="#"
              className="w-[30px] h-[30px] hover:opacity-80 transition-opacity"
              aria-label="Naver"
            >
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
                <g>
                  <circle cx="15" cy="15" r="14" stroke="white" strokeWidth="2" />
                  <g clipPath="url(#clip0_1_725)">
                    <path d={svgPaths.p38eca00} fill="white" />
                  </g>
                </g>
                <defs>
                  <clipPath id="clip0_1_725">
                    <rect fill="white" height="17" transform="translate(7 7)" width="17" />
                  </clipPath>
                </defs>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
