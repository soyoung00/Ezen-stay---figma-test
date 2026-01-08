import { useState } from 'react';
import imgLeogsyeoliChimsilPeulimieomSajin from "figma:asset/0c66b61dcbfffa2b7a82d87ad635eba9f414dd3f.png";
import imgSilnaeHasgwaHamkkeLeogsyeoliMaseuteoChimsilSeuwiteu from "figma:asset/c5d85099a5e79049394895310e0ff6aa001412da.png";
import imgPungbuhanGaguwaPaEobDekeueseoAleumdaunJeonmangEulGajchunGogeubChimsilIntelieo from "figma:asset/7a8b19acb78886feb17095b3d6667ed4b7075819.png";
import imgNeolbEunJakujiYogjowaKeunYuliMunIIssneunHyeondaejeogInYogsil from "figma:asset/a5007d21bae7576c78c21d2d18049667dd33a3bb.png";
import imgLivingRoomWithStoneEthnicStyleInteriorMountainousArea2 from "figma:asset/d496838867be4cc6108a33675f03ff72e80c1a46.png";
import { imgMaskGroup, imgLivingRoomWithStoneEthnicStyleInteriorMountainousArea1 } from "../../imports/svg-xc8ig";

interface RoomCardProps {
  roomNumber: string;
  roomType: string;
  capacity: string;
  description: string[];
  imageSrc: string;
  maskImage?: string;
}

function RoomCard({ roomNumber, roomType, capacity, description, imageSrc, maskImage }: RoomCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="flex flex-col gap-6 w-full md:w-[390px] transition-transform hover:scale-105"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Room Image */}
      <div
        className="relative h-[300px] md:h-[455px] w-full overflow-hidden rounded-lg mask-alpha mask-intersect mask-no-clip mask-no-repeat"
        style={{
          maskImage: maskImage ? `url('${maskImage}')` : undefined,
          maskSize: '100% 100%',
        }}
      >
        <img
          alt={`Room ${roomNumber}`}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none transition-transform duration-500"
          style={{ transform: isHovered ? 'scale(1.1)' : 'scale(1)' }}
          src={imageSrc}
        />
      </div>

      {/* Room Info */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-4 text-[20px] font-['Montserrat:Medium','Noto_Sans_KR:Medium',sans-serif] font-medium tracking-[-1px]">
          <p className="text-black">{roomType}</p>
          <p className="text-black">{capacity}</p>
        </div>

        <div className="h-[1px] w-full bg-black" />

        <p className="font-['Montserrat:Bold','Noto_Sans_KR:Bold',sans-serif] font-bold text-[20px] text-black tracking-[-1px]">
          {roomNumber}
        </p>

        <div className="font-['Montserrat:Medium','Noto_Sans_KR:Medium',sans-serif] font-medium text-[20px] text-[#535353] tracking-[-1px]">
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

export default function Rooms() {
  const rooms = [
    {
      roomNumber: '201호',
      roomType: '원룸, 킹사이즈 베드',
      capacity: '최대 인원 2명',
      description: ['탁 트인 아늑한 공간에서', '머무는 순간 자체가 휴식이 됩니다.'],
      imageSrc: imgLeogsyeoliChimsilPeulimieomSajin,
      maskImage: imgMaskGroup,
    },
    {
      roomNumber: '202호',
      roomType: '원룸, 킹사이즈 베드',
      capacity: '최대 인원 2명',
      description: ['차분한 분위기로 정돈된 공간에서', '하루의 흐름이 부드럽게 느려집니다.'],
      imageSrc: imgPungbuhanGaguwaPaEobDekeueseoAleumdaunJeonmangEulGajchunGogeubChimsilIntelieo,
      maskImage: imgMaskGroup,
    },
    {
      roomNumber: '501호',
      roomType: '독채, 슈퍼싱글 + 퀸사이즈 베드2',
      capacity: '최대 인원 6명',
      description: ['여럿이 머물러도 각자의 쉼이 지켜지는 독채공간,', '개별 스파에서 하루를 온전히 풀어냅니다.'],
      imageSrc: imgSilnaeHasgwaHamkkeLeogsyeoliMaseuteoChimsilSeuwiteu,
      maskImage: imgMaskGroup,
    },
    {
      roomNumber: '502호',
      roomType: '독채, 슈퍼싱글 + 퀸사이즈 베드2',
      capacity: '최대 인원 6명',
      description: ['숨이 트이는 여백 속에서 개별 스파까지 함께,', '머무는 시간까지 넉넉해집니다.'],
      imageSrc: imgNeolbEunJakujiYogjowaKeunYuliMunIIssneunHyeondaejeogInYogsil,
      maskImage: imgMaskGroup,
    },
  ];

  return (
    <section id="rooms" className="py-16 md:py-24 px-4 md:px-[77px] bg-white">
      <div className="max-w-[1920px] mx-auto">
        {/* Large Feature Image */}
        <div className="mb-16 md:mb-24">
          <div
            className="relative h-[600px] md:h-[1004px] w-full overflow-hidden rounded-lg mask-alpha mask-intersect mask-no-clip mask-no-repeat"
            style={{
              maskImage: `url('${imgLivingRoomWithStoneEthnicStyleInteriorMountainousArea1}')`,
              maskSize: '100% 100%',
            }}
          >
            <img
              alt="Living room with stone ethnic style interior in mountainous area"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              src={imgLivingRoomWithStoneEthnicStyleInteriorMountainousArea2}
            />
          </div>
        </div>

        {/* Room Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-8 md:gap-12 justify-items-center">
          {rooms.map((room, index) => (
            <RoomCard key={index} {...room} />
          ))}
        </div>
      </div>
    </section>
  );
}
