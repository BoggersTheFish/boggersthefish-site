import Image from "next/image";
import { enthusiaScene, exhibitAsset } from "@/lib/exhibits";

export function EnthusiaScene({ sizes }: { sizes: string }) {
  return (
    <div className="enthusia-scene">
      <Image
        src={exhibitAsset("enthusia-season-one.webp")}
        alt={enthusiaScene.alt}
        width={1200}
        height={750}
        sizes={sizes}
        unoptimized
      />
    </div>
  );
}
