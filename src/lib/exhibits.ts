export function exhibitAsset(file: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/exhibits/${file}`;
}

export const enthusiaScene = {
  source: "https://enthusia.info/",
  alt: "Enthusia Season 1 spawn, with a castle and player-built town seen from above",
};
