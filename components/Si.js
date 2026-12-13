// Sinhala text. The .si class lists "FM Ganganee" first (see app/globals.css), then a Unicode font.
export default function Si({ children, as: Tag = "span", className = "" }) {
  return (
    <Tag lang="si" className={`si ${className}`.trim()}>
      {children}
    </Tag>
  );
}
