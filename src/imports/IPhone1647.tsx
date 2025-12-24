import svgPaths from "./svg-8q9hlx3sa8";

function Group() {
  return (
    <div className="absolute contents left-[28px] top-[287px]">
      <div className="absolute left-[243.15px] size-[122px] top-[287px]">
        <div className="absolute inset-[-6.56%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 138 138">
            <g filter="url(#filter0_df_1_905)" id="Ellipse 64">
              <path d={svgPaths.p32fff780} fill="url(#paint0_radial_1_905)" fillOpacity="0.8" shapeRendering="crispEdges" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="138" id="filter0_df_1_905" width="138" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dy="4" />
                <feGaussianBlur stdDeviation="2" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_905" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_905" mode="normal" result="shape" />
                <feGaussianBlur result="effect2_foregroundBlur_1_905" stdDeviation="4" />
              </filter>
              <radialGradient cx="0" cy="0" gradientTransform="translate(-10.3 87.3) rotate(-22.3283) scale(151.672 154.488)" gradientUnits="userSpaceOnUse" id="paint0_radial_1_905" r="1">
                <stop stopColor="#BAEBF1" />
                <stop offset="0.460271" stopColor="#46AAFD" />
                <stop offset="1" stopColor="#3BA6FF" />
              </radialGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="absolute capitalize flex flex-col font-['SF_Pro:Bold',sans-serif] font-bold h-[94.55px] justify-center leading-[0] left-[185.07px] text-[0px] text-black text-center top-[373.28px] translate-x-[-50%] translate-y-[-50%] w-[314.15px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[normal] text-[75px]">
          <span className="capitalize font-['SF_Pro:Bold',sans-serif] font-bold text-[#3baaff]" style={{ fontVariationSettings: "'wdth' 100" }}>
            Calm
          </span>
          ER
        </p>
      </div>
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
    <div className="absolute backdrop-blur-[10px] backdrop-filter content-stretch flex flex-col gap-[2px] h-[53px] items-start left-0 top-0 w-[393px]" data-name="TopNavigation">
      <StatusBar />
    </div>
  );
}

export default function IPhone() {
  return (
    <div className="bg-white mix-blend-hue relative size-full" data-name="iPhone 16 - 47">
      <div className="absolute bg-[rgba(0,0,0,0.8)] h-[5px] left-[calc(50%+0.5px)] rounded-[99px] top-[839px] translate-x-[-50%] w-[134px]" />
      <div className="absolute bg-white blur-[50px] filter h-[852px] left-0 top-0 w-[393px]" />
      <div className="absolute flex h-[207.287px] items-center justify-center left-[95px] top-[7.51px] w-[232.863px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[145.768deg] scale-y-[-100%] skew-x-[354.181deg]">
          <div className="h-[149.351px] relative w-[165.343px]">
            <div className="absolute inset-[-53.57%_-48.38%]" style={{ "--fill-0": "rgba(249, 186, 171, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 325.343 309.351">
                <g filter="url(#filter0_f_1_910)" id="Ellipse 66">
                  <ellipse cx="162.672" cy="154.676" fill="var(--fill-0, #F9BAAB)" rx="82.6717" ry="74.6756" />
                </g>
                <defs>
                  <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="309.351" id="filter0_f_1_910" width="325.343" x="0" y="0">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                    <feGaussianBlur result="effect1_foregroundBlur_1_910" stdDeviation="40" />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[292px] items-center justify-center left-[182.46px] top-[-9px] w-[325.539px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[145.768deg] scale-y-[-100%] skew-x-[354.181deg]">
          <div className="h-[215.567px] relative w-[225.87px]">
            <div className="absolute inset-[-37.11%_-35.42%]" style={{ "--fill-0": "rgba(59, 170, 255, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 385.87 375.567">
                <g filter="url(#filter0_f_1_884)" id="Ellipse 67">
                  <ellipse cx="192.935" cy="187.783" fill="var(--fill-0, #3BAAFF)" rx="112.935" ry="107.783" />
                </g>
                <defs>
                  <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="375.567" id="filter0_f_1_884" width="385.87" x="0" y="0">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                    <feGaussianBlur result="effect1_foregroundBlur_1_884" stdDeviation="40" />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[322.018px] items-center justify-center left-[-119px] top-[468px] w-[338px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[11.408deg]">
          <div className="h-[269.92px] relative w-[290.346px]">
            <div className="absolute inset-[-29.64%_-27.55%]" style={{ "--fill-0": "rgba(249, 186, 171, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 450.346 429.92">
                <g filter="url(#filter0_f_1_880)" id="Ellipse 65">
                  <ellipse cx="225.173" cy="214.96" fill="var(--fill-0, #F9BAAB)" rx="145.173" ry="134.96" />
                </g>
                <defs>
                  <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="429.92" id="filter0_f_1_880" width="450.346" x="0" y="0">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                    <feGaussianBlur result="effect1_foregroundBlur_1_880" stdDeviation="40" />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[1591.803px] items-center justify-center left-[-670.77px] top-[-525.04px] w-[1552.743px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[39.254deg]">
          <div className="h-[1255.306px] relative w-[979.454px]">
            <div className="absolute inset-[-4.78%_-6.13%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1099.45 1375.31">
                <g filter="url(#filter0_f_1_912)" id="Ellipse 65">
                  <path d={svgPaths.p11af46f0} fill="var(--fill-0, #CDE9F3)" fillOpacity="0.7" />
                </g>
                <defs>
                  <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="1375.31" id="filter0_f_1_912" width="1099.45" x="0" y="0">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                    <feGaussianBlur result="effect1_foregroundBlur_1_912" stdDeviation="30" />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[460.347px] items-center justify-center left-[-366px] top-[541px] w-[465.856px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[11.408deg]">
          <div className="h-[389.591px] relative w-[396.631px]">
            <div className="absolute inset-[-20.53%_-20.17%]" style={{ "--fill-0": "rgba(59, 170, 255, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 556.631 549.591">
                <g filter="url(#filter0_f_1_901)" id="Ellipse 65">
                  <ellipse cx="278.316" cy="274.795" fill="var(--fill-0, #3BAAFF)" rx="198.316" ry="194.795" />
                </g>
                <defs>
                  <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="549.591" id="filter0_f_1_901" width="556.631" x="0" y="0">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                    <feGaussianBlur result="effect1_foregroundBlur_1_901" stdDeviation="40" />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[460.347px] items-center justify-center left-[95px] top-[607px] w-[465.856px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[11.408deg]">
          <div className="h-[389.591px] relative w-[396.631px]">
            <div className="absolute inset-[-20.53%_-20.17%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 556.631 549.591">
                <g filter="url(#filter0_f_1_903)" id="Ellipse 65">
                  <ellipse cx="278.316" cy="274.795" fill="var(--fill-0, #ACD0FF)" fillOpacity="0.54" rx="198.316" ry="194.795" />
                </g>
                <defs>
                  <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="549.591" id="filter0_f_1_903" width="556.631" x="0" y="0">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                    <feGaussianBlur result="effect1_foregroundBlur_1_903" stdDeviation="40" />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Group />
      <p className="absolute font-['SF_Pro:Semibold',sans-serif] font-[590] leading-[normal] left-[calc(50%+3.5px)] text-[24px] text-black text-center text-nowrap top-[445px] translate-x-[-50%]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Care. Connect. Calm.
      </p>
      <TopNavigation />
    </div>
  );
}