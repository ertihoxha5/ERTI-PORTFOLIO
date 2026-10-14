import sharp from "sharp";
for (const name of ["campuslab-twin", "datacenter-simulator"])
  await sharp(`public/images/projects/${name}.png`)
    .resize(1440)
    .webp({ quality: 85 })
    .toFile(`public/images/projects/${name}.webp`);
await sharp("public/photos/ertihoxha.jpeg")
  .rotate()
  .resize(1000, 1200, { fit: "cover", position: "attention" })
  .webp({ quality: 88 })
  .toFile("public/photos/erti-portrait.webp");
