// design-sync entry: the app's reusable components, as one barrel.
// The app has no library build; this is what the converter bundles.
// Order matters: the two shims must run before any next/* module.
import "./next-env-shim";
import "./next-image-config";
import "./fonts.css";

export { default as Navbar } from "../src/components/Navbar";
export { Frame } from "../src/components/frame/Frame";
export { imageRatioCalculator } from "../src/components/frame/frameUtils";
