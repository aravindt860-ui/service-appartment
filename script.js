// Room Selection Function
function selectRoom(roomName, price) {
    document.getElementById('roomType').value = roomName + ' - ₹' + price;
    updateBookingSummary();
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
}

// Update Booking Summary
function updateBookingSummary() {
    const roomType = document.getElementById('roomType').value;
    const checkinDate = document.getElementById('checkinDate').value;
    const checkoutDate = document.getElementById('checkoutDate').value;
    const guests = document.getElementById('guests').value;

    let summaryHTML = '<p><strong>Booking Details</strong></p>';

    if (roomType) {
        summaryHTML += `<p>📍 Room: <strong>${roomType}</strong></p>`;
    }

    if (checkinDate) {
        summaryHTML += `<p>📅 Check-in: <strong>${new Date(checkinDate).toLocaleDateString('en-IN')}</strong></p>`;
    }

    if (checkoutDate) {
        summaryHTML += `<p>📅 Check-out: <strong>${new Date(checkoutDate).toLocaleDateString('en-IN')}</strong></p>`;
    }

    if (checkinDate && checkoutDate) {
        const checkIn = new Date(checkinDate);
        const checkOut = new Date(checkoutDate);
        const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
        if (nights > 0) {
            summaryHTML += `<p>🌙 Number of Nights: <strong>${nights}</strong></p>`;
        }
    }

    if (guests) {
        summaryHTML += `<p>👥 Guests: <strong>${guests}</strong></p>`;
    }

    if (roomType && checkinDate && checkoutDate) {
        const priceMatch = roomType.match(/₹([\d,]+)/);
        if (priceMatch) {
            const pricePerNight = parseInt(priceMatch[1].replace(',', ''));
            const checkIn = new Date(checkinDate);
            const checkOut = new Date(checkoutDate);
            const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
            const totalPrice = pricePerNight * nights;
            summaryHTML += `<hr style="margin: 1rem 0; border: none; border-top: 1px solid #e5e7eb;">`;
            summaryHTML += `<p style="font-size: 1.2rem;">💰 Total Amount: <strong>₹${totalPrice.toLocaleString('en-IN')}</strong></p>`;
        }
    }

    if (!roomType && !checkinDate && !checkoutDate) {
        summaryHTML = '<p>Select a room and dates to see booking details</p>';
    }

    document.getElementById('summaryContent').innerHTML = summaryHTML;
}

// Add Event Listeners for Real-time Summary Update
document.addEventListener('DOMContentLoaded', function () {
    const roomTypeSelect = document.getElementById('roomType');
    const checkinInput = document.getElementById('checkinDate');
    const checkoutInput = document.getElementById('checkoutDate');
    const guestsInput = document.getElementById('guests');

    if (roomTypeSelect) roomTypeSelect.addEventListener('change', updateBookingSummary);
    if (checkinInput) checkinInput.addEventListener('change', updateBookingSummary);
    if (checkoutInput) checkoutInput.addEventListener('change', updateBookingSummary);
    if (guestsInput) guestsInput.addEventListener('input', updateBookingSummary);

    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    if (checkinInput) checkinInput.setAttribute('min', today);
    if (checkoutInput) checkoutInput.setAttribute('min', today);

    // Form Submission
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function (e) {
            e.preventDefault();
            handleBookingSubmission();
        });
    }

    // Contact Form Submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            handleContactSubmission();
        });
    }

    // Smooth Scroll Navigation
    setupSmoothScroll();

    // Intersection Observer for Fade-in Effects
    observeElements();
});

// Handle Booking Submission
function handleBookingSubmission() {
    const guestName = document.getElementById('guestName').value;
    const guestEmail = document.getElementById('guestEmail').value;
    const guestPhone = document.getElementById('guestPhone').value;
    const roomType = document.getElementById('roomType').value;
    const checkinDate = document.getElementById('checkinDate').value;
    const checkoutDate = document.getElementById('checkoutDate').value;
    const guests = document.getElementById('guests').value;
    const specialRequests = document.getElementById('specialRequests').value;

    // Validate dates
    if (new Date(checkinDate) >= new Date(checkoutDate)) {
        alert('Check-out date must be after check-in date');
        return;
    }

    // Create booking confirmation message
    const bookingDetails = `
Name: ${guestName}
Email: ${guestEmail}
Phone: ${guestPhone}
Room: ${roomType}
Check-in: ${new Date(checkinDate).toLocaleDateString('en-IN')}
Check-out: ${new Date(checkoutDate).toLocaleDateString('en-IN')}
Guests: ${guests}
Special Requests: ${specialRequests || 'None'}
    `.trim();

    // Show confirmation
    alert(`Thank you for your booking!\n\n${bookingDetails}\n\nWe will contact you soon to confirm your reservation.`);

    // Send email (you can integrate with a backend service here)
    sendBookingEmail(guestEmail, guestName, bookingDetails);

    // Reset form
    document.getElementById('bookingForm').reset();
    updateBookingSummary();
}

// Handle Contact Form Submission
function handleContactSubmission() {
    const contactForm = document.getElementById('contactForm');
    const formData = new FormData(contactForm);
    
    // Show confirmation
    alert('Thank you for reaching out! We will get back to you soon.');
    
    // Reset form
    contactForm.reset();
}

// Send Booking Email (integrate with backend)
function sendBookingEmail(email, name, bookingDetails) {
    // This is a placeholder - integrate with your backend service
    // Example: Send to Firebase, AWS Lambda, or your own server
    console.log(`Sending booking confirmation to: ${email}`);
    console.log(bookingDetails);
    
    // You can uncomment and use this with a backend:
    // fetch('/api/send-booking-email', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({
    //         email: email,
    //         name: name,
    //         bookingDetails: bookingDetails
    //     })
    // });
}

// Smooth Scroll Navigation
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Intersection Observer for Animations
function observeElements() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all cards and sections
    document.querySelectorAll('.room-card, .amenity-item, .contact-info, .contact-form').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
}

// Scroll to Top Button (optional enhancement)
function createScrollToTopButton() {
    const button = document.createElement('button');
    button.id = 'scrollToTop';
    button.innerHTML = '↑';
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background-color: #1e40af;
        color: white;
        border: none;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        font-size: 24px;
        cursor: pointer;
        display: none;
        z-index: 999;
        transition: all 0.3s;
    `;

    document.body.appendChild(button);

    window.addEventListener('scroll', function () {
        if (window.pageYOffset > 300) {
            button.style.display = 'block';
        } else {
            button.style.display = 'none';
        }
    });

    button.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    button.addEventListener('mouseenter', function () {
        this.style.backgroundColor = '#1e3a8a';
        this.style.transform = 'scale(1.1)';
    });

    button.addEventListener('mouseleave', function () {
        this.style.backgroundColor = '#1e40af';
        this.style.transform = 'scale(1)';
    });
}

// Initialize scroll to top button
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createScrollToTopButton);
} else {
    createScrollToTopButton();
}

// Utility function to format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR'
    }).format(amount);
}

// Log initialization
console.log('The Right Choice Service Apartments - Website Loaded Successfully');
