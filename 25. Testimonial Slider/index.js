/**
 * Project: Premium Testimonial Slider Logic
 * Description: Manages the automated cycling of customer social proof data.
 * Features recursive timing and structured data management.
 */

// Structured Testimonial Data Array
const testimonials = [
    {
        name: "Sophia Sterling",
        role: "Chief Design Officer",
        photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300",
        message: "This platform has completely transformed how I manage my workflows. The interface is intuitive, and the speed is unmatched in the industry today."
    },
    {
        name: "Jonathan Vance",
        role: "Lead Software Architect",
        photoUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300",
        message: "The attention to detail and professional aesthetics are what set this project apart. It's rare to find a tool that balances power with such a clean experience."
    },
    {
        name: "Elena Rodriguez",
        role: "Startup Founder",
        photoUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300",
        message: "As a founder, I need tools that scale with my ambition. This system provided exactly the foundation I needed to launch and grow my digital presence."
    }
];

// Selection of DOM elements for dynamic updates
const imgEl = document.getElementById('user-img');
const textEl = document.getElementById('quote-text');
const usernameEl = document.getElementById('username');
const roleEl = document.querySelector('.role');

// Tracking the current testimonial focus
let currentIndex = 0;

/**
 * updateTestimonial
 * Synchronizes the UI with the testimonial data at the current index,
 * then schedules the next transition.
 */
function updateTestimonial() {
    // 1. Destructure data for the current index
    const { name, role, photoUrl, message } = testimonials[currentIndex];

    // 2. Perform DOM updates
    imgEl.src = photoUrl;
    textEl.innerText = message;
    usernameEl.innerText = name;
    roleEl.innerText = role;

    // 3. Increment index and handle loop-around
    currentIndex++;
    if (currentIndex === testimonials.length) {
        currentIndex = 0;
    }

    // 4. Recursive scheduling for the next slide (4 seconds for better readability)
    setTimeout(() => {
        updateTestimonial();
    }, 4000);
}

// Initial start of the carousel lifecycle
updateTestimonial();