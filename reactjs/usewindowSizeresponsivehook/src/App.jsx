import useWindowSize from "./useWindowSize";

export default function App() {
  const { width, height } = useWindowSize();

  let device;

  if (width < 600) {
    device = "Mobile";
  } else if (width < 1024) {
    device = "Tablet";
  } else {
    device = "Desktop";
  }

  return (
    <div className={`container ${device.toLowerCase()}`}>
      <h1>Responsive React App</h1>
      <h2>{device} View</h2>

      <p>Width: {width}px</p>
      <p>Height: {height}px</p>

      {device === "Mobile" && <p>📱 Mobile Layout</p>}
      {device === "Tablet" && <p>📲 Tablet Layout</p>}
      {device === "Desktop" && <p>🖥 Desktop Layout</p>}
    </div>
  );
}
