// Static SVG geometry. CSS moves the entire group without a rendering loop.
const traces = Array.from({ length: 28 }, (_, i) => {
  const t = i / 27;
  return (
    <path
      key={i}
      d={`M -10 ${260 + 80 * t} C 130 ${70 + 310 * t} 190 ${480 - 220 * t} 350 270 S 550 ${40 + 240 * t} 710 ${225 - 150 * t}`}
    />
  );
});
export default function Signal() {
  return (
    <div className="signal" aria-hidden="true">
      <svg viewBox="0 0 700 500" fill="none">
        <defs>
          <linearGradient id="spectrum">
            <stop stopColor="#68a8ff" stopOpacity="0" />
            <stop offset=".24" stopColor="#78caff" />
            <stop offset=".72" stopColor="#81e4d7" />
            <stop offset="1" stopColor="#609fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g stroke="url(#spectrum)" strokeWidth=".7">
          {traces}
        </g>
      </svg>
      <div className="orbit">
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}
