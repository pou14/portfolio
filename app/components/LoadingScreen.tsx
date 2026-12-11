import Image from "next/image";

export default function LoadingScreen() {
  return (
    <div className="loading-screen" role="status" aria-live="polite">
      <Image src="/branding/logo.png" alt="" width={180} height={180} priority unoptimized />
      <p>Loading page</p>
    </div>
  );
}
