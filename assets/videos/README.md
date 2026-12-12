# Performance media
Place an authorized MP4 named performance.mp4 here. Both home and media pages detect it when served over HTTP. Local previews stay on the device. Add captions for spoken content before release.

Video configuration: after adding an authorized MP4, set data-src="assets/videos/performance.mp4" in index.html and data-src="../assets/videos/performance.mp4" in pages/media.html. Empty data-src disables network probing and retains local preview.
