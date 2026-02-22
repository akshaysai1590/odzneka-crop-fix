// Import image processing and path utilities
const sharp = require('sharp');
const path = require('path');

// Function to crop image into a perfect circle
async function cropToCircle(inputPath, outputPath) {

  // Remove black borders from the image
  const trimmed = await sharp(inputPath)
    .trim({ background: '#000000', threshold: 40 })
    .toBuffer();

  // Get image dimensions
  const metadata = await sharp(trimmed).metadata();
  const size = Math.min(metadata.width, metadata.height);

  // Calculate edge trim and circle radius (ADJUSTABLE: 0.03 to 0.07)
  const edgeTrim = Math.floor(size * 0.09);
  
  const radius = (size / 2) - edgeTrim;

  // Create SVG circular mask
  const circleMask = Buffer.from(
    `<svg width="${size}" height="${size}">
      <circle cx="${size / 2}" cy="${size / 2}" r="${radius}" fill="white"/>
    </svg>`
  );

  // Apply circular mask and save as PNG
  await sharp(trimmed)
    .resize(size, size)
    .composite([{ input: circleMask, blend: 'dest-in' }])
    .png()
    .toFile(outputPath);

  // Log success message
  console.log(`✅ Done! Saved to: ${outputPath}`);
}

// Define input and output file paths
const input  = path.join(__dirname, 'Gemini_Generated_Image_ihfjbfihfjbfihfj.png');
const output = path.join(__dirname, 'oracle-badge-circle-final.png');

// Execute the crop function
cropToCircle(input, output).catch(console.error);