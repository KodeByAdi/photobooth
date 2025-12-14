let currentSlot = 1;
const totalSlots = 3;
let stream = null;

document.addEventListener('DOMContentLoaded', () => {
    initCamera();
});

// 1. Setup Camera
async function initCamera() {
    const video = document.getElementById('camera-feed');
    try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true });
        video.srcObject = stream;
    } catch (err) {
        alert("Camera access required!");
        console.error(err);
    }
}

// 2. Helper for delays
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

// 3. Automated Session Logic
async function startAutomatedSession() {
    const overlay = document.getElementById('start-overlay');
    
    // Hide Start Screen
    overlay.style.opacity = '0';
    await sleep(500);
    overlay.style.display = 'none';

    // Loop through 3 photos
    for (let i = 1; i <= totalSlots; i++) {
        currentSlot = i;
        await runCountdown();
        captureFrame(i);
        
        // Brief pause between photos (unless it's the last one)
        if (i < totalSlots) {
            await sleep(2000); // 2 second pause to change pose
        }
    }
    
    alert("Session Complete! Don't forget to email your photos.");
}

// 4. Countdown Function
async function runCountdown() {
    const countdownEl = document.getElementById('countdown-display');
    countdownEl.style.display = 'block';

    for (let count = 3; count > 0; count--) {
        countdownEl.innerText = count;
        await sleep(1000); // Wait 1 second
    }
    
    countdownEl.style.display = 'none';
}

// 5. Capture Logic
function captureFrame(slotNum) {
    const video = document.getElementById('camera-feed');
    const canvas = document.getElementById('capture-canvas');
    const flash = document.getElementById('flash');

    // Visual Flash
    flash.style.opacity = '1';
    setTimeout(() => flash.style.opacity = '0', 150);

    // Capture
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    
    // Mirror effect
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0);

    // Update Slot
    const dataUrl = canvas.toDataURL('image/png');
    const slot = document.getElementById(`slot-${slotNum}`);
    slot.innerHTML = `<img src="${dataUrl}" alt="Captured Photo">`;
    slot.style.border = "none";
}