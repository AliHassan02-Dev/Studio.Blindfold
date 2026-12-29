import optimizedImages from '../data/optimizedImages.json';

// Returns the props for an <img>: the lighter copies where they exist
// (made by `npm run optimize-images`), otherwise the original file.
// `sizes` tells the browser how wide the image is shown, so phones get the small copy.
export const imageProps = (src, sizes) => {
  const entry = optimizedImages[src];
  if (!entry) return { src };

  const { variants } = entry;
  const encode = (path) => encodeURI(path);
  if (variants.length === 1) return { src: encode(variants[0].src) };
  return {
    src: encode(variants[variants.length - 1].src),
    srcSet: variants.map((variant) => `${encode(variant.src)} ${variant.width}w`).join(', '),
    sizes,
  };
};

// Still frame for a Cloudinary video. Logo animations finish on the logo, so use a late frame.
// If that frame is blank, set `posterFrame` on the project ("so_90p" = 90% of the way through).
export const videoPoster = (project, width = 640) => {
  const url = project?.projectImage?.V1;
  if (!url?.includes('/video/upload/')) return undefined;
  const frame = project.posterFrame ?? (/^logo/i.test(project.videoType || '') ? 'so_75p' : 'so_2');
  return url
    .replace('/video/upload/', `/video/upload/${frame},w_${width},q_auto,f_auto/`)
    .replace(/\.\w+$/, '.jpg');
};

// A few silent seconds of a Cloudinary video, light enough to play on the homepage
export const videoClip = (project, from, to, width) =>
  project.projectImage.V1.replace(
    '/video/upload/',
    `/video/upload/so_${from},eo_${to},w_${width},ac_none,q_auto:low,f_auto:video/`
  );
