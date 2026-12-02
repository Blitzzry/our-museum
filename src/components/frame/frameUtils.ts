export function imageRatioCalculator(
    width: number,
    height: number
  ) {
    const ratio = width / height;
  
    if (ratio < 0.85) {
      return "portrait";
    }
    if (ratio < 1.15) {
      return "square";
    }
    if (ratio < 1.85) {
      return "landscape";
    }
    return "panoramic";
  }