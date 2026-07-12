// Setup Constants & Elements
const frameCount = 240;
const canvas = document.getElementById("scroll-canvas");
const context = canvas.getContext("2d");
const scrollContainer = document.getElementById("scroll-experience");

// Image Cache Array
const images = [];
let loadedCount = 0;

// Setup image file path helper
function currentFrame(index) {
    const paddedIndex = String(index).padStart(3, '0');
    return `./frames/ezgif-frame-${paddedIndex}.jpg`;
}

// Preload Images
function preloadImages() {
    for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        img.src = currentFrame(i);
        img.onload = () => {
            loadedCount++;
            // Draw immediately if it is the first frame or the currently active frame
            const currentIndex = getCurrentFrameIndex();
            if (i - 1 === currentIndex) {
                renderFrame(currentIndex);
            }
        };
        images.push(img);
    }
}

// Resize Canvas to fit screen like "object-fit: cover"
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    renderFrame(getCurrentFrameIndex());
}

// Draw image covering the full canvas
function drawImageCover(ctx, img) {
    if (!img || !img.complete) return;
    const canvasRatio = canvas.width / canvas.height;
    const imgRatio = img.width / img.height;
    
    let drawWidth, drawHeight, drawX, drawY;
    
    if (canvasRatio > imgRatio) {
        drawWidth = canvas.width;
        drawHeight = canvas.width / imgRatio;
        drawX = 0;
        drawY = (canvas.height - drawHeight) / 2;
    } else {
        drawWidth = canvas.height * imgRatio;
        drawHeight = canvas.height;
        drawX = (canvas.width - drawWidth) / 2;
        drawY = 0;
    }
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
}

// Render active image index
function renderFrame(index) {
    if (images[index]) {
        drawImageCover(context, images[index]);
    }
}

// Calculate active frame index based on scroll position of target container
function getCurrentFrameIndex() {
    const rect = scrollContainer.getBoundingClientRect();
    const containerHeight = rect.height;
    const windowHeight = window.innerHeight;
    
    // Scroll distance within the container
    const scrollDistance = -rect.top;
    const maxScroll = containerHeight - windowHeight;
    
    if (scrollDistance <= 0) return 0;
    if (scrollDistance >= maxScroll) return frameCount - 1;
    
    const scrollFraction = scrollDistance / maxScroll;
    return Math.min(frameCount - 1, Math.floor(scrollFraction * frameCount));
}

// Smooth scroll update loop
let lastIndex = -1;
function updateScroll() {
    const index = getCurrentFrameIndex();
    if (index !== lastIndex) {
        renderFrame(index);
        lastIndex = index;
    }
    
    // Manage floating text cards based on scroll fraction
    const rect = scrollContainer.getBoundingClientRect();
    const scrollFraction = -rect.top / (rect.height - window.innerHeight);
    
    updateOverlays(scrollFraction);
    
    requestAnimationFrame(updateScroll);
}

// Overlay Text ranges
function updateOverlays(fraction) {
    const overlays = [
        { id: "overlay-1", start: 0.05, end: 0.25 },
        { id: "overlay-2", start: 0.28, end: 0.48 },
        { id: "overlay-3", start: 0.52, end: 0.72 },
        { id: "overlay-4", start: 0.76, end: 0.95 }
    ];
    
    overlays.forEach(overlay => {
        const el = document.getElementById(overlay.id);
        if (!el) return;
        
        if (fraction >= overlay.start && fraction <= overlay.end) {
            el.classList.add("active");
        } else {
            el.classList.remove("active");
        }
    });
}

// Initialize Application
function init() {
    window.addEventListener("resize", resizeCanvas);
    
    // Start preloading in background
    preloadImages();
    
    // Setup initial canvas state
    resizeCanvas();
    
    // Start drawing loop on frame updates
    requestAnimationFrame(updateScroll);
}

// Start
init();
