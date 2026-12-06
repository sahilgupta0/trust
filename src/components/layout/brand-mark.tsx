import { assets } from "@/config/assets";
import { TempleImage } from "@/components/media/temple-image";
import styles from "./brand-mark.module.css";

export function BrandMark() {
  return (
    <div className={styles.mark} aria-hidden="true">
      <TempleImage
        asset={assets.logo}
        sizes="(max-width: 30rem) 48px, 72px"
        fit="contain"
        ratio={1}
      />
    </div>
  );
}
