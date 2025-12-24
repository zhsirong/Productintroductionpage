import svgPaths from "./svg-o03taglh1h";
import imgUniversityHospital from "figma:asset/ef15a31e23db7151538fcbb952063b227420f44e.png";
import imgAvatar from "figma:asset/379c7d530bf054b86b5fe698082539f7ae87e9f6.png";
import imgDepth4Frame0 from "figma:asset/ff511b9c1517c72f52707ce6239d82d93e1a9c9c.png";
import imgDepth4Frame1 from "figma:asset/2d8a987c2ed8a28c5decb6c477bd2298e4828ca2.png";
import imgDepth4Frame2 from "figma:asset/3651cd11ec371ee26d1e815a9a61f0c28ed2da9b.png";

function Group() {
  return (
    <div className="h-[20px] relative shrink-0 w-[15px]" data-name="Group">
      <div className="absolute inset-[-5%_-6.67%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 22">
          <g id="Group">
            <path d={svgPaths.p3ff37a00} id="Vector" stroke="var(--stroke-0, black)" strokeLinejoin="round" strokeWidth="2" />
            <path d={svgPaths.p1150b400} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Frame8() {
  return (
    <div className="absolute bg-[#efeff0] content-stretch flex items-center justify-center left-[314px] rounded-[99px] size-[40px] top-[4px]">
      <Group />
    </div>
  );
}

function Label() {
  return (
    <div className="basis-0 bg-[rgba(255,255,255,0.3)] grow min-h-px min-w-px relative rounded-[20px] shrink-0" data-name="Label也玻璃！">
      <div aria-hidden="true" className="absolute border border-black border-solid inset-[-0.5px] pointer-events-none rounded-[20.5px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[16px] py-[12px] relative w-full">
          <div className="absolute bg-[#d9d9d9] h-[48px] left-0 rounded-[20px] top-0 w-[361px]" />
          <p className="font-['SF_Pro:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#8a8a8e] text-[20px] text-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
            What are you looking for?
          </p>
          <Frame8 />
        </div>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="bg-white relative shrink-0 w-[393px]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between px-[16px] py-[8px] relative w-full">
        <Label />
      </div>
    </div>
  );
}

function UniversityHospital() {
  return (
    <div className="h-[201px] relative rounded-[12px] shrink-0 w-[358px]" data-name="University Hospital">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[12px] size-full" src={imgUniversityHospital} />
    </div>
  );
}

function Avatar() {
  return (
    <div className="relative rounded-[40px] shrink-0 size-[72px]" data-name="avatar">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[40px] size-full" src={imgAvatar} />
    </div>
  );
}

function Frame3() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start leading-[normal] min-h-px min-w-px relative shrink-0 text-nowrap">
      <p className="font-['SF_Pro:Bold',sans-serif] font-bold overflow-ellipsis overflow-hidden relative shrink-0 text-[20px] text-black w-[289px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        You are in University Hospital
      </p>
      <p className="font-['SF_Pro:Regular',sans-serif] font-normal min-w-full overflow-ellipsis overflow-hidden relative shrink-0 text-[16px] text-[rgba(0,0,0,0.5)] w-[min-content]" style={{ fontVariationSettings: "'wdth' 100" }}>{`Hi Mary, We're here to support you.`}</p>
    </div>
  );
}

function Avatar1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Avatar">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center p-[12px] relative w-full">
          <Avatar />
          <Frame3 />
        </div>
      </div>
    </div>
  );
}

function Depth3Frame() {
  return (
    <div className="relative shrink-0 w-full" data-name="Depth 3, Frame 0">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[16px] py-[8px] relative w-full">
          <div className="-webkit-box font-['SF_Pro:Bold',sans-serif] font-bold h-[48px] leading-[normal] overflow-ellipsis overflow-hidden relative shrink-0 text-[#3baaff] text-[18px] w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
            <p className="mb-0">Patient ID: 293847</p>
            <p>10:15 AM · Emergency Adult Entrance</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Buttons() {
  return (
    <div className="bg-gradient-to-r from-[#027cff] h-[48px] relative rounded-[20px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 to-[#51c7fa] w-[354px]" data-name="Buttons">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[16px] py-[8px] relative size-full">
        <p className="font-['SF_Pro:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[20px] text-nowrap text-white" style={{ fontVariationSettings: "'wdth' 100" }}>
          24/7 Mental Health Hotline
        </p>
      </div>
    </div>
  );
}

function Buttons1() {
  return (
    <div className="bg-[#f9fafb] h-[49px] relative rounded-[20px] shrink-0 w-[355px]" data-name="Buttons">
      <div aria-hidden="true" className="absolute border border-[#067fff] border-solid inset-0 pointer-events-none rounded-[20.5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
      <div className="bg-clip-padding border-[0.5px] border-[transparent] border-solid content-stretch flex items-center justify-center px-[16px] py-[8px] relative size-full">
        <p className="font-['SF_Pro:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#3baaff] text-[20px] text-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
          Health Hotline
        </p>
      </div>
    </div>
  );
}

function Depth2Frame7() {
  return (
    <div className="relative shrink-0 w-full" data-name="Depth 2, Frame 11">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center justify-center pb-[24px] pt-[12px] px-[16px] relative w-full">
          <Buttons />
          <Buttons1 />
        </div>
      </div>
    </div>
  );
}

function Frame15() {
  return (
    <div className="h-[27px] relative shrink-0 w-[24px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 27">
        <g id="Frame 427318972"></g>
      </svg>
    </div>
  );
}

function Frame14() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative w-full">
        <p className="capitalize font-['SF_Pro:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[28px] text-black text-center w-[200px]" style={{ fontVariationSettings: "'wdth' 100" }}>
          ER Snapshot
        </p>
      </div>
    </div>
  );
}

function Depth2Frame8() {
  return (
    <div className="bg-white h-[59px] relative shrink-0 w-[390px]" data-name="Depth 2, Frame 12">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pb-[8px] pt-[16px] px-[16px] relative size-full">
        <Frame15 />
        <Frame14 />
        <Frame15 />
      </div>
    </div>
  );
}

function Metric() {
  return (
    <div className="[grid-area:1_/_1] bg-[rgba(0,0,0,0)] relative rounded-[6px] shrink-0" data-name="metric">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col font-['SF_Pro:Regular',sans-serif] font-normal gap-[4px] items-start leading-[normal] p-[12px] relative text-nowrap w-full">
          <p className="min-w-full overflow-ellipsis overflow-hidden relative shrink-0 text-[16px] text-[rgba(0,0,0,0.5)] w-[min-content]" style={{ fontVariationSettings: "'wdth' 100" }}>
            Heart Rate
          </p>
          <p className="overflow-ellipsis overflow-hidden relative shrink-0 text-[20px] text-black" style={{ fontVariationSettings: "'wdth' 100" }}>
            72 bpm
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[6px]" />
    </div>
  );
}

function Metric1() {
  return (
    <div className="[grid-area:1_/_2] bg-[rgba(0,0,0,0)] relative rounded-[6px] self-start shrink-0 w-[180.5px]" data-name="metric">
      <div className="content-stretch flex flex-col font-['SF_Pro:Regular',sans-serif] font-normal gap-[4px] items-start leading-[normal] overflow-clip p-[12px] relative rounded-[inherit] text-nowrap w-full">
        <p className="min-w-full overflow-ellipsis overflow-hidden relative shrink-0 text-[16px] text-[rgba(0,0,0,0.5)] w-[min-content]" style={{ fontVariationSettings: "'wdth' 100" }}>
          Temperature
        </p>
        <p className="overflow-ellipsis overflow-hidden relative shrink-0 text-[20px] text-black" style={{ fontVariationSettings: "'wdth' 100" }}>
          98.7F
        </p>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[6px]" />
    </div>
  );
}

function Metric2() {
  return (
    <div className="[grid-area:2_/_1] bg-[rgba(0,0,0,0)] relative rounded-[6px] shrink-0" data-name="metric">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col font-['SF_Pro:Regular',sans-serif] font-normal gap-[4px] items-start leading-[normal] p-[12px] relative text-nowrap w-full">
          <p className="min-w-full overflow-ellipsis overflow-hidden relative shrink-0 text-[16px] text-[rgba(0,0,0,0.5)] w-[min-content]" style={{ fontVariationSettings: "'wdth' 100" }}>
            Blood Pressure
          </p>
          <p className="overflow-ellipsis overflow-hidden relative shrink-0 text-[20px] text-black" style={{ fontVariationSettings: "'wdth' 100" }}>
            120/80 mmHg
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[6px]" />
    </div>
  );
}

function Row() {
  return (
    <div className="gap-[8px] grid grid-cols-[repeat(2,_minmax(0px,_1fr))] grid-rows-[repeat(2,_minmax(0px,_1fr))] h-[160px] relative shrink-0 w-full" data-name="row">
      <Metric />
      <Metric1 />
      <Metric2 />
    </div>
  );
}

function Text() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px relative shrink-0 w-[366px]" data-name="text">
      <p className="font-['SF_Pro:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#8a8a8e] text-[16px] w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
        Updated 3 mins ago
      </p>
    </div>
  );
}

function List() {
  return (
    <div className="h-[196px] relative shrink-0 w-full" data-name="list">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8px] items-start px-[12px] py-0 relative size-full">
          <Row />
          <Text />
        </div>
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start leading-[normal] min-h-px min-w-px relative shrink-0" data-name="text">
      <p className="font-['SF_Pro:Bold',sans-serif] font-bold relative shrink-0 text-[22px] text-black w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
        Current Status
      </p>
      <p className="font-['SF_Pro:Regular',sans-serif] font-normal relative shrink-0 text-[16px] text-[rgba(0,0,0,0.5)] w-full" style={{ fontVariationSettings: "'wdth' 100" }}>{`Here's what to expect...`}</p>
    </div>
  );
}

function SectionTitle() {
  return (
    <div className="content-stretch flex items-center pb-0 pt-[16px] px-0 relative shrink-0 w-full" data-name="section title">
      <Text1 />
    </div>
  );
}

function Frame() {
  return <div className="bg-[#3baaff] rounded-[16px] shrink-0 size-[32px]" data-name="frame" />;
}

function Frame4() {
  return (
    <div className="basis-0 content-stretch flex flex-col font-['SF_Pro:Regular',sans-serif] font-normal grow items-start leading-[normal] min-h-px min-w-px relative shrink-0">
      <p className="relative shrink-0 text-[20px] text-black w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
        Triage Process
      </p>
      <p className="relative shrink-0 text-[16px] text-[rgba(0,0,0,0.5)] w-full" style={{ fontVariationSettings: "'wdth' 100" }}>{`You'll be assessed soon.`}</p>
    </div>
  );
}

function Item() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center px-0 py-[12px] relative shrink-0 w-full" data-name="item">
      <Frame />
      <Frame4 />
      <div className="font-['SF_Pro:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[20px] text-black text-right w-[107px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="mb-0">Next:</p>
        <p>20 minutes</p>
      </div>
      <div className="absolute bottom-0 h-0 left-0 right-0">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 369 1">
            <path d="M0 0.5H369" id="Vector 200" stroke="var(--stroke-0, black)" strokeOpacity="0.1" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame1() {
  return <div className="bg-[#b0eef1] rounded-[16px] shrink-0 size-[32px]" data-name="frame" />;
}

function Frame5() {
  return (
    <div className="basis-0 content-stretch flex flex-col font-['SF_Pro:Regular',sans-serif] font-normal grow items-start leading-[normal] min-h-px min-w-px relative shrink-0">
      <p className="relative shrink-0 text-[20px] text-black w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
        Estimated Wait
      </p>
      <p className="relative shrink-0 text-[16px] text-[rgba(0,0,0,0.5)] w-full" style={{ fontVariationSettings: "'wdth' 100" }}>{`Approximate time until you're seen.`}</p>
    </div>
  );
}

function Item1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center px-0 py-[12px] relative shrink-0 w-full" data-name="item">
      <Frame1 />
      <Frame5 />
      <div className="font-['SF_Pro:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[20px] text-black text-right w-[159px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="mb-0">Wait time:</p>
        <p>1hr 15 minutes</p>
      </div>
      <div className="absolute bottom-0 h-0 left-0 right-0">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 369 1">
            <path d="M0 0.5H369" id="Vector 200" stroke="var(--stroke-0, black)" strokeOpacity="0.1" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function List1() {
  return (
    <div className="relative shrink-0 w-full" data-name="list">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center px-[12px] py-0 relative w-full">
          <SectionTitle />
          <Item />
          <Item1 />
        </div>
      </div>
    </div>
  );
}

function Depth5Frame() {
  return (
    <div className="relative shrink-0" data-name="Depth 5, Frame 0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit]">
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[21px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-black text-nowrap w-full">Completed</p>
      </div>
    </div>
  );
}

function Depth4Frame() {
  return (
    <div className="bg-white h-full relative rounded-[12px] shadow-[0px_0px_4px_0px_rgba(0,0,0,0.1)] shrink-0 w-[184px]" data-name="Depth 4, Frame 0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip px-[8px] py-0 relative rounded-[inherit] size-full">
        <Depth5Frame />
      </div>
    </div>
  );
}

function Depth5Frame1() {
  return (
    <div className="relative shrink-0" data-name="Depth 5, Frame 0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit]">
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[21px] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[#8a8a8e] text-[14px] text-nowrap w-full">Pending</p>
      </div>
    </div>
  );
}

function Depth4Frame1() {
  return (
    <div className="h-full relative rounded-[12px] shrink-0 w-[166px]" data-name="Depth 4, Frame 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center overflow-clip px-[8px] py-0 relative rounded-[inherit] size-full">
        <Depth5Frame1 />
      </div>
    </div>
  );
}

function Depth3Frame6() {
  return (
    <div className="basis-0 bg-[#efeff0] grow h-[40px] min-h-px min-w-px relative rounded-[12px] shrink-0" data-name="Depth 3, Frame 0">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[4px] relative size-full">
          <Depth4Frame />
          <Depth4Frame1 />
        </div>
      </div>
    </div>
  );
}

function Depth2Frame1() {
  return (
    <div className="h-[64px] relative shrink-0 w-full" data-name="Depth 2, Frame 3">
      <div className="size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start px-[16px] py-[12px] relative size-full">
          <Depth3Frame6 />
        </div>
      </div>
    </div>
  );
}

function Depth4Frame3() {
  return (
    <div className="relative shrink-0" data-name="Depth 4, Frame 0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit]">
        <p className="font-['SF_Pro:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[20px] text-black text-nowrap w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
          Blood Test
        </p>
      </div>
    </div>
  );
}

function Depth4Frame4() {
  return (
    <div className="relative shrink-0 w-[81px]" data-name="Depth 4, Frame 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] w-full">
        <p className="font-['SF_Pro:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#3baaff] text-[18px] w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
          10:30 AM
        </p>
      </div>
    </div>
  );
}

function Depth3Frame7() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Depth 3, Frame 0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center relative w-full">
        <Depth4Frame3 />
        <Depth4Frame4 />
      </div>
    </div>
  );
}

function Depth5Frame2() {
  return <div className="bg-[#04c759] rounded-[99px] shrink-0 size-[20px]" data-name="Depth 5, Frame 0" />;
}

function Depth4Frame5() {
  return (
    <div className="relative self-stretch shrink-0 w-[28px]" data-name="Depth 4, Frame 0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Depth5Frame2 />
      </div>
    </div>
  );
}

function Depth3Frame1() {
  return (
    <div className="relative shrink-0 w-[28px]" data-name="Depth 3, Frame 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative w-full">
        <Depth4Frame5 />
      </div>
    </div>
  );
}

function Depth4Frame6() {
  return (
    <div className="h-[24px] relative shrink-0" data-name="Depth 4, Frame 0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex h-full items-start relative">
        <p className="font-['SF_Pro:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[20px] text-black text-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
          Normal
        </p>
      </div>
    </div>
  );
}

function Depth3Frame8() {
  return (
    <div className="relative shrink-0" data-name="Depth 3, Frame 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative">
        <Depth3Frame1 />
        <Depth4Frame6 />
      </div>
    </div>
  );
}

function Depth2Frame2() {
  return (
    <div className="bg-white h-[72px] min-h-[72px] relative shrink-0 w-full" data-name="Depth 2, Frame 4">
      <div className="flex flex-row items-center min-h-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between min-h-[inherit] px-[16px] py-[8px] relative size-full">
          <Depth3Frame7 />
          <Depth3Frame8 />
        </div>
      </div>
    </div>
  );
}

function Depth4Frame7() {
  return (
    <div className="relative shrink-0 w-[59px]" data-name="Depth 4, Frame 0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] w-full">
        <p className="font-['SF_Pro:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[20px] text-black w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
          X-Ray
        </p>
      </div>
    </div>
  );
}

function Depth4Frame8() {
  return (
    <div className="relative shrink-0" data-name="Depth 4, Frame 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit]">
        <p className="font-['SF_Pro:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#3baaff] text-[18px] w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
          11:00 AM
        </p>
      </div>
    </div>
  );
}

function Depth3Frame9() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Depth 3, Frame 0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center relative w-full">
        <Depth4Frame7 />
        <Depth4Frame8 />
      </div>
    </div>
  );
}

function Depth5Frame3() {
  return <div className="bg-[#04c759] rounded-[99px] shrink-0 size-[20px]" data-name="Depth 5, Frame 0" />;
}

function Depth4Frame9() {
  return (
    <div className="relative self-stretch shrink-0 w-[28px]" data-name="Depth 4, Frame 0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Depth5Frame3 />
      </div>
    </div>
  );
}

function Depth3Frame10() {
  return (
    <div className="relative shrink-0 w-[28px]" data-name="Depth 3, Frame 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative w-full">
        <Depth4Frame9 />
      </div>
    </div>
  );
}

function Depth4Frame10() {
  return (
    <div className="h-[24px] relative shrink-0" data-name="Depth 4, Frame 0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex h-full items-start relative">
        <p className="font-['SF_Pro:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[20px] text-black text-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
          Clear
        </p>
      </div>
    </div>
  );
}

function Depth3Frame2() {
  return (
    <div className="relative shrink-0" data-name="Depth 3, Frame 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative">
        <Depth3Frame10 />
        <Depth4Frame10 />
      </div>
    </div>
  );
}

function Depth2Frame3() {
  return (
    <div className="bg-white h-[72px] min-h-[72px] relative shrink-0 w-full" data-name="Depth 2, Frame 5">
      <div className="flex flex-row items-center min-h-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between min-h-[inherit] px-[16px] py-[8px] relative size-full">
          <Depth3Frame9 />
          <Depth3Frame2 />
        </div>
      </div>
    </div>
  );
}

function Depth4Frame11() {
  return (
    <div className="relative shrink-0 w-[80px]" data-name="Depth 4, Frame 0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] w-full">
        <p className="font-['SF_Pro:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[20px] text-black w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
          MRI
        </p>
      </div>
    </div>
  );
}

function Depth4Frame12() {
  return (
    <div className="relative shrink-0" data-name="Depth 4, Frame 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit]">
        <p className="font-['SF_Pro:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#3baaff] text-[18px] w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
          ETA: 40 min
        </p>
      </div>
    </div>
  );
}

function Depth3Frame11() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Depth 3, Frame 0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center relative w-full">
        <Depth4Frame11 />
        <Depth4Frame12 />
      </div>
    </div>
  );
}

function Depth5Frame4() {
  return <div className="bg-[red] rounded-[99px] shrink-0 size-[20px]" data-name="Depth 5, Frame 0" />;
}

function Depth4Frame13() {
  return (
    <div className="relative self-stretch shrink-0 w-[28px]" data-name="Depth 4, Frame 0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Depth5Frame4 />
      </div>
    </div>
  );
}

function Depth3Frame12() {
  return (
    <div className="relative shrink-0 w-[28px]" data-name="Depth 3, Frame 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative w-full">
        <Depth4Frame13 />
      </div>
    </div>
  );
}

function Depth4Frame14() {
  return (
    <div className="h-[24px] relative shrink-0" data-name="Depth 4, Frame 0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex h-full items-start relative">
        <p className="font-['SF_Pro:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[20px] text-black text-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
          In Progress
        </p>
      </div>
    </div>
  );
}

function Depth3Frame13() {
  return (
    <div className="relative shrink-0" data-name="Depth 3, Frame 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative">
        <Depth3Frame12 />
        <Depth4Frame14 />
      </div>
    </div>
  );
}

function Depth2Frame4() {
  return (
    <div className="bg-white h-[72px] min-h-[72px] relative shrink-0 w-full" data-name="Depth 2, Frame 6">
      <div className="flex flex-row items-center min-h-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between min-h-[inherit] px-[16px] py-[8px] relative size-full">
          <Depth3Frame11 />
          <Depth3Frame13 />
        </div>
      </div>
    </div>
  );
}

function Depth4Frame15() {
  return (
    <div className="relative shrink-0 w-full" data-name="Depth 4, Frame 0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] w-full">
        <p className="font-['SF_Pro:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[20px] text-black w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
          Ultrasound
        </p>
      </div>
    </div>
  );
}

function Depth4Frame16() {
  return (
    <div className="relative shrink-0 w-full" data-name="Depth 4, Frame 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] w-full">
        <p className="font-['SF_Pro:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#3baaff] text-[18px] w-[138px]" style={{ fontVariationSettings: "'wdth' 100" }}>
          ETA: 60 min
        </p>
      </div>
    </div>
  );
}

function Depth3Frame14() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Depth 3, Frame 0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center relative w-full">
        <Depth4Frame15 />
        <Depth4Frame16 />
      </div>
    </div>
  );
}

function Depth5Frame5() {
  return <div className="bg-[red] rounded-[99px] shrink-0 size-[20px]" data-name="Depth 5, Frame 0" />;
}

function Depth4Frame17() {
  return (
    <div className="relative self-stretch shrink-0 w-[28px]" data-name="Depth 4, Frame 0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Depth5Frame5 />
      </div>
    </div>
  );
}

function Depth3Frame15() {
  return (
    <div className="relative shrink-0 w-[28px]" data-name="Depth 3, Frame 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative w-full">
        <Depth4Frame17 />
      </div>
    </div>
  );
}

function Depth4Frame18() {
  return (
    <div className="h-[24px] relative shrink-0" data-name="Depth 4, Frame 0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex h-full items-start relative">
        <p className="font-['SF_Pro:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[20px] text-black text-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
          In Progress
        </p>
      </div>
    </div>
  );
}

function Depth3Frame16() {
  return (
    <div className="relative shrink-0" data-name="Depth 3, Frame 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative">
        <Depth3Frame15 />
        <Depth4Frame18 />
      </div>
    </div>
  );
}

function Depth2Frame5() {
  return (
    <div className="bg-white h-[72px] min-h-[72px] relative shrink-0 w-full" data-name="Depth 2, Frame 7">
      <div className="flex flex-row items-center min-h-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between min-h-[inherit] px-[16px] py-[8px] relative size-full">
          <Depth3Frame14 />
          <Depth3Frame16 />
        </div>
      </div>
    </div>
  );
}

function Buttons2() {
  return (
    <div className="bg-gradient-to-r from-[#027cff] h-[48px] relative rounded-[20px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 to-[#51c7fa] w-[354px]" data-name="Buttons">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[16px] py-[8px] relative size-full">
        <p className="font-['SF_Pro:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[20px] text-nowrap text-white" style={{ fontVariationSettings: "'wdth' 100" }}>
          View Detailed Reports
        </p>
      </div>
    </div>
  );
}

function Depth2Frame6() {
  return (
    <div className="h-[64px] relative shrink-0 w-full" data-name="Depth 2, Frame 9">
      <div className="size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start px-[16px] py-[12px] relative size-full">
          <Buttons2 />
        </div>
      </div>
    </div>
  );
}

function Depth4Frame19() {
  return (
    <div className="relative shrink-0" data-name="Depth 4, Frame 0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit]">
        <div className="font-['SF_Pro:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[22px] text-black w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
          <p className="mb-0">{`See What University Hospital `}</p>
          <p>Offers</p>
        </div>
      </div>
    </div>
  );
}

function Depth4Frame20() {
  return (
    <div className="h-[201px] relative rounded-[12px] shrink-0 w-full" data-name="Depth 4, Frame 0">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[12px] size-full" src={imgDepth4Frame0} />
    </div>
  );
}

function Depth3Frame17() {
  return (
    <div className="content-stretch flex flex-col h-[201px] items-start relative rounded-[12px] shrink-0 w-[358px]" data-name="Depth 3, Frame 0">
      <Depth4Frame20 />
    </div>
  );
}

function Depth4Frame21() {
  return (
    <div className="content-stretch flex flex-col h-[26px] items-start overflow-clip px-0 py-[4px] relative shrink-0 w-[306px]" data-name="Depth 4, Frame 1">
      <p className="font-['SF_Pro:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[22px] text-black w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
        Our hospitalization programs
      </p>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0">
      <Depth4Frame21 />
      <p className="font-['SF_Pro:Regular',sans-serif] font-normal h-[34px] leading-[normal] relative shrink-0 text-[16px] text-[rgba(0,0,0,0.5)] w-[358px]" style={{ fontVariationSettings: "'wdth' 100" }}>{`Our amazing mindful workshops and support groups offered by university hospital. `}</p>
    </div>
  );
}

function Component1() {
  return (
    <div className="relative shrink-0" data-name="Component 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip px-0 py-[10px] relative rounded-[inherit]">
        <Depth3Frame17 />
        <Frame10 />
      </div>
    </div>
  );
}

function Depth4Frame22() {
  return (
    <div className="h-[201px] relative rounded-[12px] shrink-0 w-full" data-name="Depth 4, Frame 0">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[12px] size-full" src={imgDepth4Frame1} />
    </div>
  );
}

function Depth3Frame18() {
  return (
    <div className="content-stretch flex flex-col h-[201px] items-start relative rounded-[12px] shrink-0 w-[358px]" data-name="Depth 3, Frame 0">
      <Depth4Frame22 />
    </div>
  );
}

function Depth4Frame23() {
  return (
    <div className="content-stretch flex flex-col h-[26px] items-start overflow-clip px-0 py-[4px] relative shrink-0 w-[306px]" data-name="Depth 4, Frame 1">
      <p className="font-['SF_Pro:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[22px] text-black w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
        Our social worker systems
      </p>
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0">
      <Depth4Frame23 />
      <p className="font-['SF_Pro:Regular',sans-serif] font-normal h-[34px] leading-[normal] relative shrink-0 text-[16px] text-[rgba(0,0,0,0.5)] w-[358px]" style={{ fontVariationSettings: "'wdth' 100" }}>{`Our amazing mindful workshops and support groups offered by university hospital. `}</p>
    </div>
  );
}

function Component2() {
  return (
    <div className="relative shrink-0" data-name="Component 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip px-0 py-[10px] relative rounded-[inherit]">
        <Depth3Frame18 />
        <Frame12 />
      </div>
    </div>
  );
}

function Depth4Frame24() {
  return (
    <div className="h-[201px] relative rounded-[12px] shrink-0 w-full" data-name="Depth 4, Frame 0">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[12px] size-full" src={imgDepth4Frame2} />
    </div>
  );
}

function Depth3Frame19() {
  return (
    <div className="h-[201px] relative rounded-[12px] shrink-0 w-[358px]" data-name="Depth 3, Frame 0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Depth4Frame24 />
      </div>
    </div>
  );
}

function Depth4Frame25() {
  return (
    <div className="content-stretch flex flex-col h-[26px] items-start overflow-clip px-0 py-[4px] relative shrink-0 w-[306px]" data-name="Depth 4, Frame 1">
      <p className="font-['SF_Pro:Bold',sans-serif] font-bold h-[26px] leading-[normal] relative shrink-0 text-[22px] text-black w-[320px]" style={{ fontVariationSettings: "'wdth' 100" }}>{`Local Mindfulness & Support Programs`}</p>
    </div>
  );
}

function Frame13() {
  return (
    <div className="relative shrink-0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start justify-center relative">
        <Depth4Frame25 />
        <p className="font-['SF_Pro:Regular',sans-serif] font-normal h-[34px] leading-[normal] relative shrink-0 text-[16px] text-[rgba(0,0,0,0.5)] w-[358px]" style={{ fontVariationSettings: "'wdth' 100" }}>
          Our university hospital partners provide wellness workshops and supportive group activities for seniors.
        </p>
      </div>
    </div>
  );
}

function Depth2Frame() {
  return (
    <div className="h-[933px] relative shrink-0 w-full" data-name="Depth 2, Frame 2">
      <div className="size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start p-[16px] relative size-full">
          <Depth4Frame19 />
          <p className="font-['SF_Pro:Regular',sans-serif] font-normal leading-[normal] min-w-full relative shrink-0 text-[16px] text-[rgba(0,0,0,0.5)] w-[min-content]" style={{ fontVariationSettings: "'wdth' 100" }}>
            See what you can expect here with us...
          </p>
          <Component1 />
          <Component2 />
          <Depth3Frame19 />
          <Frame13 />
        </div>
      </div>
    </div>
  );
}

function HomePage() {
  return (
    <div className="absolute bg-gradient-to-r content-stretch flex flex-col from-[#ffffff] items-center left-0 rounded-[20px] to-[#ffffff] top-[121px]" data-name="Home Page">
      <Frame2 />
      <UniversityHospital />
      <Avatar1 />
      <Depth3Frame />
      <Depth2Frame7 />
      <Depth2Frame8 />
      <List />
      <List1 />
      <Depth2Frame1 />
      <Depth2Frame2 />
      <Depth2Frame3 />
      <Depth2Frame4 />
      <Depth2Frame5 />
      <Depth2Frame6 />
      <Depth2Frame />
    </div>
  );
}

function Frame6() {
  return (
    <div className="absolute h-[51px] left-[12px] rounded-[8px] top-[1.5px] w-[369px]">
      <div aria-hidden="true" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 pointer-events-none rounded-[8px]">
        <div className="absolute bg-[#999] bg-clip-padding border-0 border-[transparent] border-solid inset-0 rounded-[8px]" />
        <div className="absolute bg-[#c4c4c4] bg-clip-padding border-0 border-[transparent] border-solid inset-0 rounded-[8px]" />
      </div>
    </div>
  );
}

function Frame9() {
  return (
    <div className="relative shrink-0 size-[30px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g id="Frame 427318925"></g>
      </svg>
    </div>
  );
}

function Frame7() {
  return (
    <div className="bg-[rgba(255,255,255,0.1)] h-[51px] relative rounded-[8px] shadow-[-2px_8px_40px_0px_rgba(147,178,194,0.69)] shrink-0 w-[369px]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between px-[8px] py-0 relative size-full">
        <Frame9 />
        <p className="capitalize font-['SF_Pro:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[0px] text-[28px] text-black w-[101px]" style={{ fontVariationSettings: "'wdth' 100" }}>
          <span className="text-[#33a8fe]" style={{ fontVariationSettings: "'wdth' 100" }}>
            Calm
          </span>
          <span style={{ fontVariationSettings: "'wdth' 100" }}>ER</span>
        </p>
        <div className="relative shrink-0 size-[30px]">
          <div className="absolute inset-[-26.67%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 46 46">
              <g filter="url(#filter0_f_1_2141)" id="Ellipse 64">
                <path d={svgPaths.pe55d400} fill="url(#paint0_linear_1_2141)" fillOpacity="0.8" />
              </g>
              <defs>
                <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="46" id="filter0_f_1_2141" width="46" x="0" y="0">
                  <feFlood floodOpacity="0" result="BackgroundImageFix" />
                  <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                  <feGaussianBlur result="effect1_foregroundBlur_1_2141" stdDeviation="4" />
                </filter>
                <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2141" x1="2082.5" x2="2082.5" y1="113.125" y2="143.125">
                  <stop stopColor="#46AAFD" />
                  <stop offset="1" stopColor="#BAEBF1" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="absolute content-stretch flex h-[54px] items-center justify-center left-1/2 px-[16px] py-[8px] top-[60px] translate-x-[-50%] w-[393px]" data-name="Header">
      <Frame6 />
      <Frame7 />
    </div>
  );
}

function Depth4Frame26() {
  return (
    <div className="h-[32px] relative shrink-0 w-[33px]" data-name="Depth 4, Frame 0">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 33 32">
        <g id="Depth 4, Frame 0">
          <path clipRule="evenodd" d={svgPaths.p157f04f0} fill="var(--fill-0, #3BAAFF)" fillRule="evenodd" id="Vector - 0" />
        </g>
      </svg>
    </div>
  );
}

function Depth4Frame27() {
  return (
    <div className="relative shrink-0" data-name="Depth 4, Frame 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['SF_Pro:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#3baaff] text-[16px] text-center w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
          <p className="leading-[normal]">Home</p>
        </div>
      </div>
    </div>
  );
}

function Depth3Frame20() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center justify-center min-h-px min-w-px relative shrink-0" data-name="Depth 3, Frame 0">
      <Depth4Frame26 />
      <Depth4Frame27 />
    </div>
  );
}

function Depth4Frame2() {
  return (
    <div className="[grid-area:1_/_1] h-[32px] ml-0 mt-0 relative w-[33px]" data-name="Depth 4, Frame 2">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 33 32">
        <g id="Depth 4, Frame 2">
          <path d={svgPaths.p8ce3980} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Depth4Frame28() {
  return (
    <div className="[grid-area:1_/_1] content-stretch flex flex-col items-center ml-[8.5px] mt-[32px] relative" data-name="Depth 4, Frame 1">
      <div className="flex flex-col font-['SF_Pro:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[16px] text-black text-center w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[normal]">AI</p>
      </div>
    </div>
  );
}

function Group2() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <Depth4Frame2 />
      <Depth4Frame28 />
    </div>
  );
}

function Depth3Frame21() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center justify-center min-h-px min-w-px relative rounded-[27px] shrink-0" data-name="Depth 3, Frame 1">
      <Group2 />
    </div>
  );
}

function Group1() {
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
        <Group1 />
      </div>
    </div>
  );
}

function Depth4Frame29() {
  return (
    <div className="h-[32px] relative shrink-0" data-name="Depth 4, Frame 0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex h-full items-center justify-center relative">
        <IconParkOutlineFamily />
      </div>
    </div>
  );
}

function Depth4Frame30() {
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
      <Depth4Frame29 />
      <Depth4Frame30 />
    </div>
  );
}

function Depth4Frame31() {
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

function Depth4Frame32() {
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
      <Depth4Frame31 />
      <Depth4Frame32 />
    </div>
  );
}

function Depth4Frame33() {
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

function Depth4Frame34() {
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

function Depth3Frame3() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-center justify-center min-h-px min-w-px relative shrink-0" data-name="Depth 3, Frame 3">
      <Depth4Frame33 />
      <Depth4Frame34 />
    </div>
  );
}

function Frame11() {
  return (
    <div className="bg-[rgba(0,0,0,0)] content-stretch flex gap-[15px] h-[60px] items-center px-[20px] py-0 relative rounded-[99px] shrink-0 w-[352px]">
      <div className="absolute bg-[rgba(224,224,224,0.8)] h-[54px] left-[7px] rounded-[32px] top-1/2 translate-y-[-50%] w-[75px]" />
      <Depth3Frame20 />
      <Depth3Frame21 />
      <Depth3Frame5 />
      <Depth3Frame4 />
      <Depth3Frame3 />
    </div>
  );
}

function Component() {
  return (
    <div className="absolute bottom-[24px] content-stretch flex flex-col items-start justify-center left-[calc(50%+0.5px)] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] translate-x-[-50%]" data-name="做出了!! 苹果效果！！">
      <div className="absolute h-[60px] left-0 rounded-[99px] top-0 w-[352px]">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[99px]">
          <div className="absolute bg-[#999] inset-0 rounded-[99px]" />
          <div className="absolute bg-[#c4c4c4] inset-0 rounded-[99px]" />
        </div>
      </div>
      <Frame11 />
    </div>
  );
}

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
    <div className="absolute backdrop-blur-[10px] backdrop-filter bg-white content-stretch flex flex-col gap-[2px] h-[53px] items-start left-0 top-0 w-[393px]" data-name="TopNavigation">
      <StatusBar />
    </div>
  );
}

export default function Home() {
  return (
    <div className="bg-white relative size-full" data-name="Home">
      <Component />
      <TopNavigation />
      <HomePage />
      <Header />
    </div>
  );
}