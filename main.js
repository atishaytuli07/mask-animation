const video = document.querySelector("#clip-video");
const masks = document.querySelectorAll(".mask-box");



function drawClipped(ctx, video, rect) {
  // Calculate aspect ratios
  const videoAspect = video.videoWidth / video.videoHeight;
  const windowAspect = window.innerWidth / window.innerHeight;
  
  // Calculate how the video would be displayed to cover the entire window
  let displayWidth, displayHeight, displayX, displayY;
  
  if (videoAspect > windowAspect) {
    // Video is wider - fit to height, center horizontally
    displayHeight = window.innerHeight;
    displayWidth = displayHeight * videoAspect;
    displayX = (window.innerWidth - displayWidth) / 2;
    displayY = 0;
  } else {
    // Video is taller - fit to width, center vertically
    displayWidth = window.innerWidth;
    displayHeight = displayWidth / videoAspect;
    displayX = 0;
    displayY = (window.innerHeight - displayHeight) / 2;
  }
  
  // Calculate the scale factor between video dimensions and display dimensions
  const scaleX = video.videoWidth / displayWidth;
  const scaleY = video.videoHeight / displayHeight;
  
  // Calculate which portion of the video corresponds to the mask position
  const sourceX = (rect.left - displayX) * scaleX;
  const sourceY = (rect.top - displayY) * scaleY;
  const sourceWidth = rect.width * scaleX;
  const sourceHeight = rect.height * scaleY;
  
  // Draw the corresponding portion of the video to the canvas
  ctx.drawImage(
    video,
    sourceX,
    sourceY,
    sourceWidth,
    sourceHeight,
    0,
    0,
    rect.width,
    rect.height
  );
}


function draw() {
  masks.forEach((mask) => {
    const canvas = mask.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    const rect = mask.getBoundingClientRect();

    canvas.width = rect.width;
    canvas.height = rect.height;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    drawClipped(ctx, video, rect);
  });

  requestAnimationFrame(draw);
}

video.addEventListener("loadeddata", ()=>{
  video.play();
  draw();
});

masks.forEach(mask=>{
  let isDragging = false;
  let offsetX, offsetY;
  let currentX = 0, currentY = 0;
  let targetX = 0, targetY = 0;

  // Get initial position
  const rect = mask.getBoundingClientRect();
  currentX = targetX = rect.left;
  currentY = targetY = rect.top;

  mask.addEventListener("mousedown", e=>{
    isDragging = true;
    mask.style.cursor = "grabbing";
    const rect = mask.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;
  })

  document.addEventListener("mousemove", e=>{
    if (isDragging){
      targetX = e.clientX - offsetX;
      targetY = e.clientY - offsetY;
    }
  })

  document.addEventListener("mouseup", ()=>{
    isDragging = false;
    mask.style.cursor = "grab";
  })

  // Smooth animation loop
  function animate() {
    if (isDragging) {
      // Lerp for smooth movement
      currentX += (targetX - currentX) * 0.15;
      currentY += (targetY - currentY) * 0.15;
      
      mask.style.left = currentX + "px";
      mask.style.top = currentY + "px";
    }
    requestAnimationFrame(animate);
  }
  animate();
})