const canvas = document.getElementById("scroll-canvas");
const context = canvas.getContext("2d");

// Configuration parameters for the preloaded image matrix array sequence
const frameCount = 148; 

// High-speed asset delivery loop mapping frames to system tracking positions
const currentFrame = index => (
  `https://www.apple.com/105/media/us/airpods-pro/2019/1299e2f5_9206_4470_be6e_e69f9d1b8f19/anim/sequence/large/01-hero-lightpass/${index.toString().padStart(4, '0')}.jpg`
);

const images = [];
const engineState = { frame: 0 };

// Preload sequence frames to avoid flickering while scrubbing
for (let i = 1; i < frameCount; i++) {
  const img = new Image();
  img.src = currentFrame(i);
  images.push(img);
}

// Adjust viewport context to prevent element stretching
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    render();
}

window.addEventListener('resize', resizeCanvas);

// Render pipeline paints the exact active frame onto the canvas matching aspect ratios
function render() {
    context.clearRect(0, 0, canvas.width, canvas.height);
    const activeImage = images[engineState.frame];
    
    if (activeImage) {
        const imgRatio = activeImage.width / activeImage.height;
        const canvasRatio = canvas.width / canvas.height;
        let drawWidth, drawHeight, offsetX, offsetY;

        if (canvasRatio > imgRatio) {
            drawWidth = canvas.width;
            drawHeight = canvas.width / imgRatio;
            offsetX = 0;
            offsetY = (canvas.height - drawHeight) / 2;
        } else {
            drawWidth = canvas.height * imgRatio;
            drawHeight = canvas.height;
            offsetX = (canvas.width - drawWidth) / 2;
            offsetY = 0;
        }

        context.drawImage(activeImage, offsetX, offsetY, drawWidth, drawHeight);
    }
}

// Tracks page window travel metrics and links them frame-by-frame to the canvas
window.addEventListener("scroll", () => {
  const html = document.documentElement;
  const scrollTop = html.scrollTop;
  const maxScrollTop = html.scrollHeight - window.innerHeight;
  const scrollFraction = scrollTop / maxScrollTop;
  
  // Maps scroll value accurately across index array allocations
  const frameIndex = Math.min(
    frameCount - 2,
    Math.floor(scrollFraction * frameCount)
  );
  
  engineState.frame = frameIndex;
  requestAnimationFrame(render);
});

// Structural initialization on load validation flags
images[0].onload = () => {
    resizeCanvas();
};