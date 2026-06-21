# Demo Video

`demo_video_MEZZINE_YASSINE.mp4` is a four-minute, 1280×720 H.264 slideshow-style demonstration assembled from project screenshots with timed caption cards.

The project also includes:

- narration script
- storyboard
- recording checklist
- SRT captions
- individual screenshots

To regenerate the video, run:

```bash
python3 tools/record_demo.py
```

If fresh browser screenshots are available in `screenshots/`, the tool uses them. Otherwise it creates clear fallback presentation cards so the MP4 can still be generated.

