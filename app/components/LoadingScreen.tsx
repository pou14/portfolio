import Image from "next/image";

export default function LoadingScreen() {
  return (
    <div className="loading-screen" role="status" aria-live="polite">
      <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/branding/logo.png`} alt="" width={180} height={180} priority unoptimized />
      <p>Loading page</p>
    </div>
  );
}
