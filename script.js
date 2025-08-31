// Initialize Lucide icons
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Lucide icons
    lucide.createIcons();
    
    // Set current year in footer
    document.getElementById('current-year').textContent = new Date().getFullYear();
    
    // Form handling
    const form = document.getElementById('contact-form-element');
    const submitBtn = document.getElementById('submit-btn');
    
    form.addEventListener('submit', handleFormSubmit);
    
    // Add input validation
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearErrors);
    });
});
// Video play button handling
document.addEventListener('DOMContentLoaded', () => {
    const videoCards = document.querySelectorAll('.video-card');

    videoCards.forEach((card, index) => {
        const video = card.querySelector('video');
        const playOverlay = card.querySelector('.absolute.inset-0'); // your play overlay div

        if (video && playOverlay) {
            playOverlay.addEventListener('click', () => {
                video.play();
                playOverlay.style.display = "none"; // hide play button while playing
            });

            // show play button again when video ends
            video.addEventListener('ended', () => {
                playOverlay.style.display = "flex";
            });

            // also pause other videos when a new one plays
            video.addEventListener('play', () => {
                document.querySelectorAll('.video-card video').forEach(v => {
                    if (v !== video) v.pause();
                });
            });
        }
    });
});

// Smooth scrolling function
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Form validation
function validateField(event) {
    const field = event.target;
    const formGroup = field.closest('.form-group');
    const errorElement = formGroup.querySelector('.error-message');
    
    // Clear previous errors
    field.classList.remove('error');
    errorElement.classList.remove('show');
    errorElement.textContent = '';
    
    // Validate based on field type
    let isValid = true;
    let errorMessage = '';
    
    if (field.name === 'name') {
        if (field.value.trim().length < 2) {
            isValid = false;
            errorMessage = 'Le nom doit contenir au moins 2 caractères';
        }
    } else if (field.name === 'phone') {
        if (field.value.trim().length < 8) {
            isValid = false;
            errorMessage = 'Le numéro de téléphone doit contenir au moins 8 caractères';
        }
    } else if (field.name === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(field.value)) {
            isValid = false;
            errorMessage = 'Veuillez entrer une adresse email valide';
        }
    }
    
    if (!isValid) {
        field.classList.add('error');
        errorElement.textContent = errorMessage;
        errorElement.classList.add('show');
    }
    
    return isValid;
}

// Clear errors on input
function clearErrors(event) {
    const field = event.target;
    const formGroup = field.closest('.form-group');
    const errorElement = formGroup.querySelector('.error-message');
    
    field.classList.remove('error');
    errorElement.classList.remove('show');
    errorElement.textContent = '';
}

// Form submission handler
async function handleFormSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const submitBtn = document.getElementById('submit-btn');
    const inputs = form.querySelectorAll('input[required]');
    
    // Validate all required fields
    let isFormValid = true;
    inputs.forEach(input => {
        const fieldValid = validateField({ target: input });
        if (!fieldValid) {
            isFormValid = false;
        }
    });
    
    if (!isFormValid) {
        showToast('Veuillez corriger les erreurs dans le formulaire', 'error');
        return;
    }
    
    // Get form data
    const formData = new FormData(form);
    const data = {
        name: formData.get('name'),
        phone: formData.get('phone'),
        email: formData.get('email'),
        message: formData.get('message') || ''
    };
    
    // Show loading state
    form.classList.add('loading');
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
        <span class="flex items-center justify-center gap-2">
            <svg class="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Envoi en cours...</span>
        </span>
    `;
    
    try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Log form data (replace with actual API call)
        console.log('Form data:', data);
        
        // Success handling
        showToast('Merci ! Nous vous recontacterons très bientôt.', 'success');
        form.reset();
        
        // Re-initialize icons after form reset
        setTimeout(() => {
            lucide.createIcons();
        }, 100);
        
    } catch (error) {
        console.error('Form submission error:', error);
        showToast('Une erreur est survenue. Veuillez réessayer.', 'error');
    } finally {
        // Reset loading state
        form.classList.remove('loading');
        submitBtn.disabled = false;
        submitBtn.innerHTML = `
            <span class="flex items-center justify-center gap-2">
                <i data-lucide="send" class="w-5 h-5"></i>
                <span>Réserver ma place</span>
            </span>
        `;
        lucide.createIcons();
    }
}

// Toast notification system
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    const toastIcon = toast.querySelector('[data-lucide]');
    
    // Set message
    toastMessage.textContent = message;
    
    // Set icon and colors based on type
    if (type === 'success') {
        toast.querySelector('.border-l-4').className = 'bg-white border-l-4 border-green-500 rounded-lg shadow-lg p-4 min-w-80';
        toastIcon.setAttribute('data-lucide', 'check-circle');
        toastIcon.className = 'w-5 h-5 text-green-500';
    } else if (type === 'error') {
        toast.querySelector('.border-l-4').className = 'bg-white border-l-4 border-red-500 rounded-lg shadow-lg p-4 min-w-80';
        toastIcon.setAttribute('data-lucide', 'x-circle');
        toastIcon.className = 'w-5 h-5 text-red-500';
    }
    
    // Re-initialize icons
    lucide.createIcons();
    
    // Show toast
    toast.classList.add('toast-show');
    
    // Hide toast after 4 seconds
    setTimeout(() => {
        toast.classList.remove('toast-show');
    }, 4000);
}

// Add intersection observer for animations (optional)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation (optional)
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.video-card');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

document.getElementById("contact-form-element").addEventListener("submit", function(e) {
  e.preventDefault();

  const btn = document.getElementById("submit-btn");
  btn.disabled = true;
  btn.innerHTML = "⏳ جاري الإرسال...";

  fetch("https://script.google.com/macros/s/AKfycbzf-mv8UKjul2sWQXBZpGxtMz5t72a6wbMDtqOBCGzofaZ59h5HA2k3Gbb6pVyjOCb_7w/exec", {
    method: "POST",
    body: JSON.stringify({
      name: this.elements["name"].value,
      phone: this.elements["phone"].value,
      message: this.elements["message"].value
    }),
    headers: {
      "Content-Type": "application/json"
    }
  })
  .then(res => res.json())
  .then(data => {
    console.log("✅ Success:", data);
    alert("Your message was sent successfully!");
  })
  .catch(err => {
    console.error("❌ Error:", err);
    alert("حدث خطأ أثناء الإرسال، حاول مرة أخرى.");
  })
  .finally(() => {
    btn.disabled = false;
    btn.innerHTML = '<span class="flex items-center justify-center gap-2"><i data-lucide="send" class="w-5 h-5"></i><span>تسجيل البيانات</span></span>';
  });
});

