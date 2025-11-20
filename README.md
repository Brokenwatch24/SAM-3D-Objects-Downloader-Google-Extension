# Meta 3D Model Downloader - Chrome Extension

Download Gaussian Splat (.ply) 3D models from Meta's Segment Anything demo.

## Installation Instructions

### Method 1: Load as Unpacked Extension (Recommended)

1. Open Google Chrome
2. Go to `chrome://extensions/`
3. Enable **"Developer mode"** (toggle in top-right corner)
4. Click **"Load unpacked"**
5. Select the `Meta3DDownloader` folder
6. Done! The extension is now installed

### Method 2: Install from ZIP

1. Extract the ZIP file
2. Follow the steps from Method 1 above

## How to Use

### Option A: Use the Download Button (Automatic)

1. Go to https://aidemos.meta.com/segment-anything/editor/convert-image-to-3d
2. Upload an image and generate a 3D model
3. A **"📥 Download PLY"** button will appear automatically on the page
4. Click the button to download your .ply file

### Option B: Use the Extension Popup

1. Click the extension icon in your Chrome toolbar
2. Click **"Download 3D Model (.ply)"**
3. The model will download automatically

## What You'll Download

- **File Format:** .ply (Gaussian Splat)
- **Typical Size:** 2-5 MB
- **Compatible With:**
  - CloudCompare (free viewer)
  - MeshLab
  - Blender (with plugins)
  - Online Gaussian Splat viewers

## Troubleshooting

**Button doesn't appear:**
- Refresh the page
- Make sure you've generated a 3D model first
- Check that the extension is enabled

**Download fails:**
- Generate a 3D model first
- Wait for the model to fully load
- Try refreshing and generating again

**"No 3D model found" error:**
- You need to upload an image and click "Generate 3D" first
- Wait for the generation to complete
- The model must be visible on screen

## Technical Details

- Works only on: aidemos.meta.com
- Downloads the largest resource (>500KB) from fbcdn.net
- Files are saved as `.ply` format
- No data is sent to external servers
- All processing happens locally in your browser

## Privacy

This extension:
- ✅ Only runs on Meta's demo page
- ✅ Works entirely offline (no external servers)
- ✅ Does not collect any data
- ✅ Does not track your usage
- ✅ Open source - you can inspect all code

## Support

Having issues? 
1. Check that you're on the correct page
2. Make sure you've generated a 3D model
3. Try refreshing the page
4. Disable and re-enable the extension

## Version History

- **v1.0** (2024) - Initial release
  - Auto-inject download button
  - Popup interface
  - Support for .ply format

---

Made with ❤️ for 3D creators

Enjoy your 3D models! 🎉
