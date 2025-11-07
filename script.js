// Image Slider Logic
const sliderImages = [
    'slider_image-1.jpg', // Replace with your actual image paths
    'toys_slider_image-2.jpg',
    'Shampoos__conditioners_pc._CB796616147_.png'
];

let currentImageIndex = 0;
const sliderImageElement = document.getElementById('slider-image');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

// Function to update the image source
function updateSliderImage() {
    sliderImageElement.src = sliderImages[currentImageIndex];
}

// Handler for the "Next" button
nextBtn.addEventListener('click', () => {
    // Go to the next image, wrap around to the first if at the end
    currentImageIndex = (currentImageIndex + 1) % sliderImages.length;
    updateSliderImage();
});

// Handler for the "Previous" button
prevBtn.addEventListener('click', () => {
    // Go to the previous image, wrap around to the last if at the beginning
    currentImageIndex = (currentImageIndex - 1 + sliderImages.length) % sliderImages.length;
    updateSliderImage();
});

// Optional: Auto-slide the images (e.g., every 5 seconds)
setInterval(() => {
    currentImageIndex = (currentImageIndex + 1) % sliderImages.length;
    updateSliderImage();
}, 5000);

// Initialize the first image
updateSliderImage();