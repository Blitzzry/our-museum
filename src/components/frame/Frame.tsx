import Image from "next/image";
import styles from "./frame.module.css"

type FrameProps = {
    src: string;
    title: string;
    preset: "portrait" | "square" | "landscape" | "panoramic";
};

const frameImages = {
    portrait: "/images/frames/b3756e6a-391a-4b73-b0ce-c7e91264f9d9.png",
    square: "/images/frames/Minimal Gold Square Picture Frame.png",
    landscape: "/images/frames/Classic Gold Frame on White.png",
    panoramic: "/images/frames/Classic Gold Frame on White.png",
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