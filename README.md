# Video Mask Frame Project

A simple interactive video masking effect where you can drag frames around the screen and see a video playing through them.

## What This Does

This project creates draggable frames (masks) that reveal a video playing underneath. As you move the frames around, the video remains visible through them, showing the correct portion of the video based on where the frame is positioned.

## How It Works

### Frame Movement
- Each frame is draggable using mouse interactions
- Smooth animation is achieved using linear interpolation (lerp) for fluid movement
- Frames can be positioned anywhere on the screen

### Video Masking
- A hidden video plays in the background covering the entire viewport
- Each frame contains a canvas element that acts as a "window" to the video
- The canvas calculates which portion of the video should be visible based on the frame's position
- As you drag a frame, the canvas continuously updates to show the correct video segment
- The video maintains proper aspect ratio and scaling across all frames

## Demo

Here's how the frames look and behave:

![Frame Example 1](01.png)
![Frame Example 2](02.png)
![Frame Example 3](03.png)

## Technologies Used

- HTML5 Canvas for rendering video portions
- Vanilla JavaScript for drag interactions and video calculations
- CSS for styling and positioning
- Tailwind CSS for utility classes

### Happy Coding!
