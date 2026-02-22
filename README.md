# Odzneka Crop Fix

A Node.js script to crop images into perfect circles with automatic border trimming.

## Features

- Automatically trims black borders
- Crops image to perfect circle
- Adjustable edge trimming parameter
- Saves as PNG

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

1. Place your image file in the same directory as `cropBadge.js`
2. Update the input filename in `cropBadge.js` if needed
3. Run the script:
   ```bash
   node cropBadge.js
   ```

The processed image will be saved as `oracle-badge-circle-final.png`

## Requirements

- Node.js
- Image file in the same directory as the script

## Adjusting Results

If the circle doesn't look right, modify the `edgeTrim` parameter in `cropBadge.js`:
- Try values between 0.03 and 0.07 instead of 0.09
