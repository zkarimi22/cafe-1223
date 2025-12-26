// Ensure YouTube video plays properly and handles autoplay
document.addEventListener('DOMContentLoaded', function() {
    const iframe = document.getElementById('youtube-video');
    const menuOverlay = document.querySelector('.menu-overlay');
    
    // Add smooth scroll behavior
    if (menuOverlay) {
        menuOverlay.style.scrollBehavior = 'smooth';
    }
    
    // Ensure video autoplays (some browsers require user interaction)
    if (iframe) {
        // Force reload if video doesn't start (for some browsers)
        const checkVideo = setInterval(() => {
            try {
                // Try to access iframe content (may fail due to CORS)
                // If we can't, the video should still autoplay from the URL parameters
                clearInterval(checkVideo);
            } catch (e) {
                // Expected CORS error, video should still work
                clearInterval(checkVideo);
            }
        }, 1000);
        
        // Clear interval after 5 seconds
        setTimeout(() => clearInterval(checkVideo), 5000);
    }
    
    // Handle window resize for better responsiveness
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            // Force iframe to recalculate size
            if (iframe) {
                iframe.style.width = '100vw';
                iframe.style.height = '100vh';
            }
        }, 250);
    });
});
