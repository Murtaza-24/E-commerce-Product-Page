document.addEventListener('DOMContentLoaded', () => {
    
    // --- Gallery Logic ---
    const thumbnails = document.querySelectorAll('.thumbnail');
    const mainImage = document.getElementById('mainImage');
    const placeholderText = mainImage.querySelector('.placeholder-text');

    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', () => {
            // Remove active class from all
            thumbnails.forEach(t => t.classList.remove('active'));
            // Add to clicked
            thumb.classList.add('active');

            // Fade animation
            mainImage.classList.add('fade');
            
            setTimeout(() => {
                // Update main image background and text
                const bg = thumb.style.background;
                const colorName = thumb.getAttribute('data-color');
                
                mainImage.style.background = bg;
                placeholderText.textContent = colorName;
                
                mainImage.classList.remove('fade');
            }, 150); // Matches CSS transition duration
        });
    });

    // --- Variant Selection Logic ---
    // Color Swatches
    const colorSwatches = document.querySelectorAll('.color-swatch');
    const colorDisplay = document.getElementById('colorDisplay');

    colorSwatches.forEach(swatch => {
        swatch.addEventListener('click', () => {
            colorSwatches.forEach(s => s.classList.remove('active'));
            swatch.classList.add('active');
            
            const colorName = swatch.getAttribute('data-color');
            colorDisplay.textContent = colorName;

            // Optional: Auto-switch gallery to match color
            const targetThumb = document.querySelector(`.thumbnail[data-color="${colorName}"]`);
            if (targetThumb) targetThumb.click();
        });
    });

    // Switches (Linear, Tactile, Clicky)
    const switchBtns = document.querySelectorAll('.switch-btn');
    
    switchBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            switchBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // --- Quantity Stepper Logic ---
    const qtyInput = document.getElementById('qtyInput');
    const qtyMinus = document.getElementById('qtyMinus');
    const qtyPlus = document.getElementById('qtyPlus');

    qtyMinus.addEventListener('click', () => {
        let current = parseInt(qtyInput.value);
        if (current > 1) {
            qtyInput.value = current - 1;
        }
    });

    qtyPlus.addEventListener('click', () => {
        let current = parseInt(qtyInput.value);
        if (current < parseInt(qtyInput.max)) {
            qtyInput.value = current + 1;
        }
    });

    // --- Add to Cart Animation ---
    const mainAddToCartBtn = document.getElementById('mainAddToCartBtn');
    
    mainAddToCartBtn.addEventListener('click', () => {
        if (mainAddToCartBtn.classList.contains('added')) return;

        mainAddToCartBtn.classList.add('added');
        
        // Reset after 2.5 seconds
        setTimeout(() => {
            mainAddToCartBtn.classList.remove('added');
        }, 2000);
    });

    // --- Wishlist Toggle ---
    const wishlistBtn = document.getElementById('wishlistBtn');
    
    wishlistBtn.addEventListener('click', () => {
        wishlistBtn.classList.toggle('active');
    });

    // --- Tab Switching Logic ---
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active from all tabs and panes
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));

            // Add active to clicked tab
            btn.classList.add('active');
            
            // Show target pane
            const targetId = btn.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // Scroll to reviews if review count is clicked
    const reviewCountLink = document.querySelector('.review-count');
    reviewCountLink.addEventListener('click', () => {
        const reviewTabBtn = document.querySelector('.tab-btn[data-target="reviewTab"]');
        reviewTabBtn.click();
        document.querySelector('.tab-section').scrollIntoView({ behavior: 'smooth' });
    });

    // --- Sticky Cart Bar Logic ---
    const stickyCartBar = document.getElementById('stickyCartBar');
    const stickyAddToCartBtn = document.getElementById('stickyAddToCartBtn');

    // Intersection Observer to show/hide sticky bar based on main button visibility
    const observer = new IntersectionObserver((entries) => {
        const entry = entries[0];
        // If main button is NOT intersecting (out of view), show sticky bar
        if (!entry.isIntersecting && entry.boundingClientRect.top < 0) {
            stickyCartBar.classList.add('visible');
        } else {
            stickyCartBar.classList.remove('visible');
        }
    }, {
        root: null,
        threshold: 0,
        rootMargin: "-100px 0px 0px 0px" // Triggers slightly after passing the button
    });

    observer.observe(mainAddToCartBtn);

    // Sync sticky button click with main button logic
    stickyAddToCartBtn.addEventListener('click', () => {
        // Trigger main button animation
        mainAddToCartBtn.click();
        
        // Optional UI feedback on the sticky button itself
        const originalText = stickyAddToCartBtn.textContent;
        stickyAddToCartBtn.textContent = "Added!";
        stickyAddToCartBtn.style.backgroundColor = "var(--success)";
        stickyAddToCartBtn.style.color = "#fff";
        
        setTimeout(() => {
            stickyAddToCartBtn.textContent = originalText;
            stickyAddToCartBtn.style.backgroundColor = "var(--text-main)";
        }, 2500);
    });

});