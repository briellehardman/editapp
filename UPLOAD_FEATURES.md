# Video Upload Features - Phase 1 Enhancement

## What's New

The project setup workflow now includes a **dedicated video upload step** that makes it easy to add videos from your camera roll, photos app, or computer.

## How to Use

### 1. Create a New Project
- Click **"New Project"** on the Dashboard
- Enter a project name and optional description
- Click **Next** to continue

### 2. Select Content Type
- Choose the type of content you're creating:
  - 🎥 Talking to Camera
  - 🍔 Food Review
  - 💼 Sponsored Content
  - 📢 UGC Advertisement
  - 📦 Product Demo
  - 🌟 Lifestyle & Vlogs
  - ⚙️ Custom
- Click **Next** to continue

### 3. Configure Settings
- **Video Format**: Choose 9:16 (mobile), 1:1 (square), or 16:9 (landscape)
- **Target Duration**: Set your desired video length using the slider
- Click **Next** to proceed to upload

### 4. Upload Videos ✨ **NEW**

#### Option A: Drag and Drop
- Drag video files directly into the dashed box
- Multiple videos can be dropped at once

#### Option B: Click to Select
- Click **"Select from Computer"** button
- Browse your files and select one or more videos

#### Option C: Mobile/Photos App (iOS, Android, Mac)
- Tap the file input area on mobile
- Select videos from your camera roll or photos app
- Files are added to the queue automatically

#### Supported Formats
- MP4 (most common)
- MOV (iPhone, Mac)
- WebM (web)
- AVI (older format)
- MKV (advanced)

#### Managing Files
- **View file size** for each video in the list
- **Remove files** by clicking the trash icon before uploading
- **Upload multiple videos** - they'll be processed in order and can be rearranged in the editing workspace

### 5. Create Project
- Once you've added all videos, click **"Create Project & Upload X Videos"**
- Project status will show "uploading" until files are ready
- You'll be taken to the project workspace

## Technical Details

### File Validation
- Files are validated for type and size before upload
- Invalid files are rejected with clear error messages
- Video extensions checked: .mp4, .mov, .webm, .avi, .mkv

### Browser Compatibility
- Works on desktop browsers (Chrome, Safari, Firefox, Edge)
- Works on mobile browsers (supports native file pickers)
- Drag-and-drop supported on desktop

### Storage
- Files are stored in the browser's local storage
- Currently stored as File objects (Phase 2 will add backend processing)
- No data leaves your device without your consent

## Future Enhancements

Phase 2 and beyond will add:
- Real file uploading to backend storage
- Video preview thumbnails
- Automatic video processing and analysis
- Multi-file management and reordering
- Progress tracking for uploads
