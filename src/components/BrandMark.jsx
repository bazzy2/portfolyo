export default function BrandMark({ width = 44, height = 24, animated = false }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 64 34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M2 32V4H24V32M24 14H44V32M44 22H62V32"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
        style={
          animated
            ? {
                strokeDasharray: 200,
                strokeDashoffset: 200,
                animation: 'bkMarkDraw 1.3s cubic-bezier(0.22, 1, 0.36, 1) forwards',
              }
            : undefined
        }
      />
      {animated && (
        <style>{`
          @keyframes bkMarkDraw {
            to { stroke-dashoffset: 0; }
          }
        `}</style>
      )}
    </svg>
  );
}
