import Image from "next/image";
import styles from "./frame.module.css"
import portraitFrame from "../../../public/images/frames/b3756e6a-391a-4b73-b0ce-c7e91264f9d9.png";
import squareFrame from "../../../public/images/frames/Minimal Gold Square Picture Frame.png";
import classicFrame from "../../../public/images/frames/Classic Gold Frame on White.png";

type FrameProps = {
    src: string;
    title: string;
    preset: "portrait" | "square" | "landscape" | "panoramic";
};

// Imported (not string paths) so the frame art travels with the component
// wherever it is bundled.
const frameImages = {
    portrait: portraitFrame,
    square: squareFrame,
    landscape: classicFrame,
    panoramic: classicFrame,
};

export function Frame({
    src,
    title,
    preset,
}: FrameProps) {
    return (
        <div className={`${styles.frame} ${styles[preset]}`}>
            <div className={styles.photoArea}>
                <Image
                    src={src}
                    alt={title}
                    fill
                    className={styles.photo}
                    sizes="(max-width: 768px) 100vw, 30vw"
                />
            </div>
            <Image
                src={frameImages[preset]}
                alt=""
                fill
                className={styles.frameOverlay}
                sizes="(max-width: 768px) 100vw, 30vw"
            />
        </div>
    );
}