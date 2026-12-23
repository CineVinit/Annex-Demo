export function SchoolCrest({ light = false }: { light?: boolean }) {
  const stroke = light ? '#D4B464' : '#B8933E';
  const fill = light ? '#10203A' : '#0A1628';
  return (
    <svg
      width="32"
      height="36"
      viewBox="0 0 32 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M16 2L3 7V17.5C3 25.4 8.5 31.8 16 34C23.5 31.8 29 25.4 29 17.5V7L16 2Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.4"
      />
      <path
        d="M16 9L9 23.5H12.2L13.5 20.6H18.5L19.8 23.5H23L16 9ZM14.6 18.2L16 14.9L17.4 18.2H14.6Z"
        fill={stroke}
      />
      <path d="M10.5 26.5H21.5" stroke={stroke} strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}
