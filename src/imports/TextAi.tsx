import svgPaths from "./svg-ovn4ud5ql9";

function StatusBarTime() {
  return (
    <div className="h-[21px] relative rounded-[24px] shrink-0 w-[54px]" data-name="_StatusBar-time">
      <p className="absolute font-['Outfit:SemiBold',sans-serif] font-semibold h-[20px] leading-[22px] left-[27px] text-[17px] text-black text-center top-px tracking-[-0.408px] translate-x-[-50%] w-[54px]">9:41</p>
    </div>
  );
}

function LeftSide() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow h-full items-center justify-center min-h-px min-w-px relative shrink-0" data-name="Left Side">
      <StatusBarTime />
    </div>
  );
}

function TrueDepthCamera() {
  return <div className="absolute bg-black h-[37px] left-[calc(50%-22.5px)] rounded-[100px] top-1/2 translate-x-[-50%] translate-y-[-50%] w-[80px]" data-name="TrueDepth camera" />;
}

function FaceTimeCamera() {
  return <div className="absolute bg-black left-[calc(50%+44px)] rounded-[100px] size-[37px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="FaceTime camera" />;
}

function StatusBarDynamicIsland() {
  return (
    <div className="bg-black h-[37px] relative rounded-[100px] shrink-0 w-[125px]" data-name="StatusBar-dynamicIsland">
      <TrueDepthCamera />
      <FaceTimeCamera />
    </div>
  );
}

function DynamicIsland() {
  return (
    <div className="content-stretch flex flex-col h-full items-center pb-0 pt-[10px] px-0 relative shrink-0" data-name="Dynamic Island">
      <StatusBarDynamicIsland />
    </div>
  );
}

function SignalWifiBattery() {
  return (
    <div className="h-[13px] relative shrink-0 w-[78.401px]" data-name="Signal, Wifi, Battery">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 78.4012 13">
        <g id="Signal, Wifi, Battery">
          <g id="Icon / Mobile Signal">
            <path d={svgPaths.p1ec31400} fill="var(--fill-0, black)" />
            <path d={svgPaths.p19f8d480} fill="var(--fill-0, black)" />
            <path d={svgPaths.p13f4aa00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p1bfb7500} fill="var(--fill-0, black)" />
          </g>
          <path d={svgPaths.p36909200} fill="var(--fill-0, black)" id="Wifi" />
          <g id="_StatusBar-battery">
            <path d={svgPaths.pb6b7100} id="Outline" opacity="0.35" stroke="var(--stroke-0, #888888)" />
            <path d={svgPaths.p9c6aca0} fill="var(--fill-0, #888888)" id="Battery End" opacity="0.4" />
            <path d={svgPaths.p2cb42c00} fill="var(--fill-0, black)" id="Fill" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function RightSide() {
  return (
    <div className="basis-0 content-stretch flex grow h-full items-center justify-center min-h-px min-w-px relative shrink-0" data-name="Right Side">
      <SignalWifiBattery />
    </div>
  );
}

function StatusBar() {
  return (
    <div className="content-stretch flex h-[59px] items-end justify-center relative shrink-0 w-full" data-name="StatusBar">
      <LeftSide />
      <DynamicIsland />
      <RightSide />
    </div>
  );
}

function TopNavigation() {
  return (
    <div className="backdrop-blur-[10px] backdrop-filter content-stretch flex flex-col gap-[2px] h-[53px] items-start relative shrink-0 w-[393px]" data-name="TopNavigation">
      <StatusBar />
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 top-0">
      <TopNavigation />
    </div>
  );
}

function Section() {
  return (
    <div className="absolute contents left-0 top-0" data-name="Section 1">
      <Frame />
    </div>
  );
}

function Depth4Frame() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Depth 4, Frame 0">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g clipPath="url(#clip0_1_2944)" id="Depth 4, Frame 0">
          <path clipRule="evenodd" d={svgPaths.p242cebf0} fill="var(--fill-0, #0D141C)" fillRule="evenodd" id="Vector - 0" />
          <g id="Depth 5, Frame 0"></g>
        </g>
        <defs>
          <clipPath id="clip0_1_2944">
            <rect fill="white" height="24" width="24" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Depth3Frame2() {
  return (
    <button className="cursor-pointer relative shrink-0 size-[48px]" data-name="Depth 3, Frame 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
        <Depth4Frame />
      </div>
    </button>
  );
}

function Depth3Frame3() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Depth 3, Frame 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative w-full">
        <p className="font-['Inter:Bold',sans-serif] font-bold leading-[23px] not-italic relative shrink-0 text-[#0d141c] text-[18px] text-center w-full">CalmER Text AI</p>
      </div>
    </div>
  );
}

function Depth6Frame() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full" data-name="Depth 6, Frame 0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute left-0 size-[24px] top-0" data-name="Vector - 0">
          <div className="absolute inset-[9.38%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.5 19.5">
              <path clipRule="evenodd" d={svgPaths.p3c5c4c80} fill="var(--fill-0, #0D141C)" fillRule="evenodd" id="Vector - 0" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Depth5Frame() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Depth 5, Frame 0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative w-full">
        <Depth6Frame />
      </div>
    </div>
  );
}

function Depth4Frame3() {
  return (
    <div className="h-[48px] max-w-[480px] relative rounded-[12px] shrink-0" data-name="Depth 4, Frame 0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex h-full items-center justify-center max-w-[inherit] overflow-clip relative rounded-[inherit]">
        <Depth5Frame />
      </div>
    </div>
  );
}

function Depth3Frame1() {
  return (
    <div className="relative shrink-0 w-[48px]" data-name="Depth 3, Frame 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-end relative w-full">
        <Depth4Frame3 />
      </div>
    </div>
  );
}

function Depth2Frame() {
  return (
    <div className="absolute bg-white content-stretch flex items-center justify-between left-0 pb-[8px] pt-[16px] px-[16px] top-[59px] w-[393px]" data-name="Depth 2, Frame 0">
      <Depth3Frame2 />
      <Depth3Frame3 />
      <Depth3Frame1 />
    </div>
  );
}

function Depth4Frame4() {
  return (
    <div className="h-[32px] relative shrink-0 w-[33px]" data-name="Depth 4, Frame 0">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 33 32">
        <g id="Depth 4, Frame 0">
          <path clipRule="evenodd" d={svgPaths.p157f04f0} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector - 0" />
        </g>
      </svg>
    </div>
  );
}

function Depth4Frame1() {
  return (
    <div className="relative shrink-0" data-name="Depth 4, Frame 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['SF_Pro:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[16px] text-black text-center w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
          <p className="leading-[normal]">Home</p>
        </div>
      </div>
    </div>
  );
}

function Depth3Frame() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center justify-center min-h-px min-w-px relative shrink-0" data-name="Depth 3, Frame 0">
      <Depth4Frame4 />
      <Depth4Frame1 />
    </div>
  );
}

function Depth4Frame2() {
  return (
    <div className="h-[32px] relative shrink-0 w-[31px]" data-name="Depth 4, Frame 2">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31 32">
        <g id="Depth 4, Frame 2">
          <path d={svgPaths.p21e6db00} fill="var(--fill-0, #3BAAFF)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Depth4Frame5() {
  return (
    <div className="relative shrink-0" data-name="Depth 4, Frame 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['SF_Pro:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#3baaff] text-[16px] text-center w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
          <p className="leading-[normal]">AI</p>
        </div>
      </div>
    </div>
  );
}

function Depth3Frame6() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center justify-center min-h-px min-w-px relative rounded-[32px] shrink-0" data-name="Depth 3, Frame 1">
      <Depth4Frame2 />
      <Depth4Frame5 />
    </div>
  );
}

function Group() {
  return (
    <div className="absolute inset-[16.67%_8.33%]" data-name="Group">
      <div className="absolute inset-[-6.25%_-5%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.0002 18.0003">
          <g id="Group">
            <path d={svgPaths.pea04300} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeWidth="2" />
            <path d={svgPaths.p284ffe00} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            <path d={svgPaths.pc903100} id="Vector_3" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            <path d={svgPaths.p10018940} id="Vector_4" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function IconParkOutlineFamily() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="icon-park-outline:family">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <Group />
      </div>
    </div>
  );
}

function Depth4Frame6() {
  return (
    <div className="h-[32px] relative shrink-0" data-name="Depth 4, Frame 0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex h-full items-center justify-center relative">
        <IconParkOutlineFamily />
      </div>
    </div>
  );
}

function Depth4Frame7() {
  return (
    <div className="relative shrink-0" data-name="Depth 4, Frame 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['SF_Pro:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[16px] text-black text-center w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
          <p className="leading-[normal]">Family</p>
        </div>
      </div>
    </div>
  );
}

function Depth3Frame5() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center justify-center min-h-px min-w-px relative shrink-0" data-name="Depth 3, Frame 5">
      <Depth4Frame6 />
      <Depth4Frame7 />
    </div>
  );
}

function Depth4Frame8() {
  return (
    <div className="h-[32px] relative shrink-0 w-[34px]" data-name="Depth 4, Frame 0">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34 32">
        <g id="Depth 4, Frame 0">
          <path d={svgPaths.p29890f0} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Depth4Frame9() {
  return (
    <div className="relative shrink-0" data-name="Depth 4, Frame 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['SF_Pro:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[16px] text-black text-center w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
          <p className="leading-[normal]">Hub</p>
        </div>
      </div>
    </div>
  );
}

function Depth3Frame4() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center justify-center min-h-px min-w-px relative shrink-0" data-name="Depth 3, Frame 4">
      <Depth4Frame8 />
      <Depth4Frame9 />
    </div>
  );
}

function Depth4Frame10() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="Depth 4, Frame 0">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Depth 4, Frame 0">
          <path clipRule="evenodd" d={svgPaths.p805600} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector - 0" />
        </g>
      </svg>
    </div>
  );
}

function Depth4Frame11() {
  return (
    <div className="relative shrink-0" data-name="Depth 4, Frame 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['SF_Pro:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[16px] text-black text-center w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
          <p className="leading-[normal]">Settings</p>
        </div>
      </div>
    </div>
  );
}

function Depth3Frame7() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center justify-center min-h-px min-w-px relative shrink-0" data-name="Depth 3, Frame 3">
      <Depth4Frame10 />
      <Depth4Frame11 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="bg-[rgba(0,0,0,0)] content-stretch flex gap-[15px] h-[60px] items-center px-[20px] py-0 relative rounded-[99px] shrink-0 w-[352px]">
      <div className="absolute bg-[rgba(224,224,224,0.8)] h-[54px] left-[73px] rounded-[32px] top-1/2 translate-y-[-50%] w-[75px]" />
      <Depth3Frame />
      <Depth3Frame6 />
      <Depth3Frame5 />
      <Depth3Frame4 />
      <Depth3Frame7 />
    </div>
  );
}

function Component() {
  return (
    <div className="absolute content-stretch flex flex-col items-start justify-center left-[calc(50%+0.5px)] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[770px] translate-x-[-50%]" data-name="做出了!! 苹果效果！！">
      <div className="absolute h-[60px] left-0 rounded-[99px] top-0 w-[352px]">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[99px]">
          <div className="absolute bg-[#999] inset-0 rounded-[99px]" />
          <div className="absolute bg-[#c4c4c4] inset-0 rounded-[99px]" />
        </div>
      </div>
      <Frame6 />
    </div>
  );
}

function IcRoundPlus() {
  return (
    <div className="h-[29px] relative shrink-0 w-[31px]" data-name="ic:round-plus">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31 29">
        <g id="ic:round-plus">
          <path d={svgPaths.pb3b5000} fill="var(--fill-0, #8A8A8E)" id="Vector" opacity="0.6" />
        </g>
      </svg>
    </div>
  );
}

function Frame5() {
  return (
    <div className="backdrop-blur-[20px] backdrop-filter bg-gradient-to-b content-stretch flex from-[rgba(255,255,255,0.01)] items-center justify-center p-[9px] relative rounded-[99px] shrink-0 size-[45px] to-[rgba(255,255,255,0.2)]">
      <div aria-hidden="true" className="absolute border border-[#8a8a8e] border-solid inset-[-0.5px] pointer-events-none rounded-[99.5px] shadow-[-2px_6px_8px_0px_#c4d6de]" />
      <IcRoundPlus />
      <div className="absolute inset-[-0.5px] pointer-events-none shadow-[inset_0px_0.1px_2px_0px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute content-stretch flex items-end left-[12px] top-[11px]">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[26px] justify-center leading-[0] not-italic relative shrink-0 text-[#8a8a8e] text-[16px] w-[111px]">
        <p className="leading-[35px]">Ask anything</p>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="basis-0 grow h-[49px] min-h-px min-w-px relative rounded-[12px] shrink-0" style={{ backgroundImage: "linear-gradient(98.3912deg, rgba(255, 255, 255, 0.04) 3.9295%, rgba(255, 255, 255, 0.8) 38.746%)" }}>
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Frame2 />
        <div className="absolute flex h-[21px] items-center justify-center left-[220px] top-[13px] w-[17px]">
          <div className="flex-none rotate-[180deg] scale-y-[-100%]">
            <div className="h-[21px] relative w-[17px]" data-name="Vector - 0">
              <div className="absolute inset-0" style={{ "--fill-0": "rgba(138, 138, 142, 1)" } as React.CSSProperties}>
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 21">
                  <path clipRule="evenodd" d={svgPaths.p23bba100} fill="var(--fill-0, #8A8A8E)" fillRule="evenodd" id="Vector - 0" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#8a8a8e] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[-2px_6px_8px_0px_#c4d6de]" />
    </div>
  );
}

function IconamoonSendFill() {
  return (
    <div className="relative shrink-0 size-[27px]" data-name="iconamoon:send-fill">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 27">
        <g id="iconamoon:send-fill">
          <path clipRule="evenodd" d={svgPaths.p9359400} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame3() {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[#b0eef1] items-center justify-center overflow-clip px-[8px] py-[11px] relative rounded-[12px] shadow-[-2px_6px_8px_0px_#c4d6de] shrink-0 to-[#3baaff] w-[49px]">
      <IconamoonSendFill />
    </div>
  );
}

function Frame4() {
  return (
    <div className="absolute content-stretch flex gap-[8px] items-center left-0 p-[16px] top-[677px] w-[393px]">
      <Frame5 />
      <Frame1 />
      <Frame3 />
    </div>
  );
}

export default function TextAi() {
  return (
    <div className="bg-white relative size-full" data-name="TextAI">
      <Frame4 />
      <Section />
      <Depth2Frame />
      <div className="absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[63px] justify-center leading-[0] left-1/2 not-italic text-[34px] text-black text-center top-[211.5px] translate-x-[-50%] translate-y-[-50%] w-[309px]">
        <p className="leading-[23px]">Good morning. 👋</p>
      </div>
      <div className="absolute flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[60px] justify-center leading-[normal] left-1/2 not-italic text-[#8a8a8e] text-[16px] text-center top-[277px] translate-x-[-50%] translate-y-[-50%] w-[357px]">
        <p className="mb-0">Hospitals can feel a bit stressful.</p>
        <p>{`I’m here with you. `}</p>
      </div>
      <div className="absolute flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[21px] justify-center leading-[0] left-1/2 not-italic text-[#8a8a8e] text-[20px] text-center top-[338.5px] translate-x-[-50%] translate-y-[-50%] w-[357px]">
        <p className="leading-[35px]">How are you feeling today?</p>
      </div>
      <Component />
    </div>
  );
}