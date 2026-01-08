import svgPaths from "../../imports/svg-4qinmibi6a";

interface HeaderProps {
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
}

export default function Header({ isMenuOpen, setIsMenuOpen }: HeaderProps) {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white z-50 shadow-sm">
      <div className="max-w-[1920px] mx-auto px-4 md:px-[77px]">
        <div className="flex items-center justify-between h-[117px]">
          {/* Logo */}
          <div className="flex items-center gap-12">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="font-['Montserrat:Bold',sans-serif] font-bold text-[28px] md:text-[32px] text-black tracking-[-1px]"
            >
              EZEN STAY
            </button>
            
            {/* Date Selector - Hidden on mobile */}
            <div className="hidden lg:flex items-center gap-3">
              <div className="w-[44px] h-[1px] bg-black" />
              <p className="font-['Montserrat:Regular','Noto_Sans_KR:Regular',sans-serif] text-[16px] text-black tracking-[-1px]">
                언제 떠날까요?
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-[35px]">
            <button
              onClick={() => scrollToSection('about')}
              className="font-['Montserrat:Medium',sans-serif] font-medium text-[20px] text-black tracking-[-1px] hover:opacity-70 transition-opacity"
            >
              ABOUT US
            </button>
            <button
              onClick={() => scrollToSection('rooms')}
              className="font-['Montserrat:Medium',sans-serif] font-medium text-[20px] text-black tracking-[-1px] hover:opacity-70 transition-opacity"
            >
              ROOM VIEW
            </button>
            <button
              onClick={() => scrollToSection('special')}
              className="font-['Montserrat:Medium',sans-serif] font-medium text-[20px] text-black tracking-[-1px] hover:opacity-70 transition-opacity"
            >
              SPECIAL
            </button>
            <button
              onClick={() => scrollToSection('tour')}
              className="font-['Montserrat:Medium',sans-serif] font-medium text-[20px] text-black tracking-[-1px] hover:opacity-70 transition-opacity"
            >
              TOUR
            </button>
            <button
              onClick={() => scrollToSection('community')}
              className="font-['Montserrat:Medium',sans-serif] font-medium text-[20px] text-black tracking-[-1px] hover:opacity-70 transition-opacity"
            >
              COMMUNITY
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden relative w-[35px] h-[24px]"
            aria-label="Toggle menu"
          >
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 35 26">
              <g>
                <line stroke="black" strokeWidth="2" x2="35" y1="1" y2="1" />
                <line stroke="black" strokeWidth="2" x2="35" y1="13" y2="13" />
                <line stroke="black" strokeWidth="2" x2="35" y1="25" y2="25" />
              </g>
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <nav className="flex flex-col py-4 px-6 gap-4">
            <button
              onClick={() => scrollToSection('about')}
              className="font-['Montserrat:Medium',sans-serif] font-medium text-[18px] text-black tracking-[-1px] text-left py-2"
            >
              ABOUT US
            </button>
            <button
              onClick={() => scrollToSection('rooms')}
              className="font-['Montserrat:Medium',sans-serif] font-medium text-[18px] text-black tracking-[-1px] text-left py-2"
            >
              ROOM VIEW
            </button>
            <button
              onClick={() => scrollToSection('special')}
              className="font-['Montserrat:Medium',sans-serif] font-medium text-[18px] text-black tracking-[-1px] text-left py-2"
            >
              SPECIAL
            </button>
            <button
              onClick={() => scrollToSection('tour')}
              className="font-['Montserrat:Medium',sans-serif] font-medium text-[18px] text-black tracking-[-1px] text-left py-2"
            >
              TOUR
            </button>
            <button
              onClick={() => scrollToSection('community')}
              className="font-['Montserrat:Medium',sans-serif] font-medium text-[18px] text-black tracking-[-1px] text-left py-2"
            >
              COMMUNITY
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
