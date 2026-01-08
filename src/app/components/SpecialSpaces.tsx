import imgEunPalanHaneulEulBaegyeongEuloBadaUiSuyeongjang1 from "figma:asset/38c2100719647a5d5e69f1af925097afec0e4988.png";
import imgDogteughagoHyeondaejeogInYogsilIntelieoDijain3DLendeolingYeongGam2 from "figma:asset/b08ab09437c8337cf58ed0f70e8b233efdb26b49.png";
import imgBabekyuGeulilEseoEumsigEulJunbiHaneunSalamUiJungGanBubun from "figma:asset/6cac04623925d9519db3e0892b57a5017c42b56d.png";
import { imgEunPalanHaneulEulBaegyeongEuloBadaUiSuyeongjang, imgDogteughagoHyeondaejeogInYogsilIntelieoDijain3DLendeolingYeongGam1 } from "../../imports/svg-xc8ig";

interface FeatureCardProps {
  title: string;
  description: string[];
  imageSrc: string;
  maskImage: string;
  maskClass: string;
}

function FeatureCard({ title, description, imageSrc, maskImage, maskClass }: FeatureCardProps) {
  return (
    <div className="flex flex-col items-center gap-8 w-full md:w-auto">
      <div
        className={`relative ${maskClass} mask-alpha mask-intersect mask-no-clip mask-no-repeat`}
        style={{
          maskImage: `url('${maskImage}')`,
        }}
      >
        <img
          alt={title}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          src={imageSrc}
        />
      </div>
      <div className="flex flex-col items-center gap-8 text-center max-w-[322px]">
        <p className="font-['Montserrat:SemiBold','Noto_Sans_KR:Bold',sans-serif] font-semibold text-[24px] text-black tracking-[-1px]">
          {title}
        </p>
        <div className="font-['Montserrat:Medium','Noto_Sans_KR:Medium',sans-serif] font-medium leading-[25px] text-[#535353] text-[16px] tracking-[-1px]">
          {description.map((line, index) => (
            <p key={index} className={index === 0 ? 'mb-0' : ''}>
              {line}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function SpecialSpaces() {
  const features = [
    {
      title: '루프탑 수영장',
      description: [
        '여유로운 수영과 함께',
        "'이젠'만의 특별한 뷰를 한눈에 즐겨보세요.",
      ],
      imageSrc: imgEunPalanHaneulEulBaegyeongEuloBadaUiSuyeongjang1,
      maskImage: imgEunPalanHaneulEulBaegyeongEuloBadaUiSuyeongjang,
      maskClass: 'h-[400px] md:h-[752px] w-full md:w-[558px]',
    },
    {
      title: '스파',
      description: [
        '오롯이 휴식을 위해 설계된 프라이빗 스파,',
        '물의 온기와 함께 일상의 소음이 사라집니다.',
      ],
      imageSrc: imgDogteughagoHyeondaejeogInYogsilIntelieoDijain3DLendeolingYeongGam2,
      maskImage: imgDogteughagoHyeondaejeogInYogsilIntelieoDijain3DLendeolingYeongGam1,
      maskClass: 'h-[400px] md:h-[588px] w-full md:w-[557px]',
    },
    {
      title: '바베큐장',
      description: [
        '은은한 불빛 아래 준비된 전용 바베큐 공간,',
        '좋은 사람들과의 시간이 가장 맛있어지는 순간입니다.',
      ],
      imageSrc: imgBabekyuGeulilEseoEumsigEulJunbiHaneunSalamUiJungGanBubun,
      maskImage: imgEunPalanHaneulEulBaegyeongEuloBadaUiSuyeongjang,
      maskClass: 'h-[400px] md:h-[493px] w-full md:w-[558px]',
    },
  ];

  return (
    <section id="special" className="py-16 md:py-24 px-4 md:px-[77px] bg-white">
      <div className="max-w-[1783px] mx-auto">
        <div className="flex flex-col items-center gap-16 md:gap-[71px]">
          {/* Section Title */}
          <div className="flex flex-col items-center gap-[27px] text-center max-w-full md:max-w-[473px]">
            <p className="font-['Montserrat:SemiBold',sans-serif] font-semibold text-[20px] text-black tracking-[-1px]">
              SPEACIAL SPACE
            </p>
            <p className="font-['Montserrat:Bold','Noto_Sans_KR:Bold',sans-serif] font-bold text-[28px] md:text-[36px] text-black tracking-[-1px]">
              이젠, 경험할 수 있는 특별한 공간
            </p>
          </div>

          {/* Feature Cards */}
          <div className="flex flex-col md:flex-row gap-12 md:gap-[55px] items-center md:items-start justify-center w-full">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
