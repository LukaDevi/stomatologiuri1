document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Preloader Removal
    setTimeout(() => {
        document.getElementById('preloader').style.opacity = '0';
        setTimeout(() => {
            document.getElementById('preloader').style.display = 'none';
        }, 500);
    }, 1500);

    // 2. Advanced Time & Schedule Logic
    const initSchedule = () => {
        const scheduleContainer = document.getElementById('dynamic-schedule');
        const statusText = document.querySelector('.status-text');
        const statusIndicator = document.getElementById('nav-status');
        const greetingBadge = document.getElementById('greeting');
        
        const days = ['კვირა', 'ორშაბათი', 'სამშაბათი', 'ოთხშაბათი', 'ხუთშაბათი', 'პარასკევი', 'შაბათი'];
        const hours = { open: 10, close: 19 };
        const now = new Date();
        const currentDayIdx = now.getDay();
        const currentHour = now.getHours();

        // 2.1 Generate Schedule HTML
        days.forEach((day, index) => {
            if (index === 0) return; // Skip Sunday for list logic (handled separately or at bottom)
            
            const li = document.createElement('li');
            li.innerHTML = `<span>${day}</span> <span>10:00 - 19:00</span>`;
            
            if (index === currentDayIdx) {
                li.classList.add('today-active');
                li.innerHTML = `<span>${day} (დღეს)</span> <span>10:00 - 19:00</span>`;
            }
            scheduleContainer.appendChild(li);
        });
        
        // Add Sunday
        const sunLi = document.createElement('li');
        sunLi.innerHTML = `<span>კვირა</span> <span>დაკეტილია</span>`;
        sunLi.classList.add('closed-day');
        if (currentDayIdx === 0) sunLi.classList.add('today-active');
        scheduleContainer.appendChild(sunLi);

        // 2.2 Check Open/Closed Status
        let isOpen = false;
        if (currentDayIdx !== 0 && currentHour >= hours.open && currentHour < hours.close) {
            isOpen = true;
        }

        if (isOpen) {
            statusIndicator.classList.add('open');
            statusIndicator.classList.remove('closed');
            statusText.textContent = `ღიაა (${hours.close}:00-მდე)`;
        } else {
            statusIndicator.classList.add('closed');
            statusIndicator.classList.remove('open');
            statusText.textContent = 'დაკეტილია';
        }

        // 2.3 Dynamic Greeting
        let greetingMsg = "მოგესალმებით";
        if (currentHour >= 5 && currentHour < 12) greetingMsg = "დილა მშვიდობისა";
        else if (currentHour >= 12 && currentHour < 18) greetingMsg = "შუადღე მშვიდობისა";
        else greetingMsg = "საღამო მშვიდობისა";
        
        greetingBadge.textContent = greetingMsg;
    };

    initSchedule();

    // 3. Navbar Sticky Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');
    });

    // 4. Mobile Menu Toggle
    const toggleBtn = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    toggleBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = toggleBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close menu when clicking link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            toggleBtn.querySelector('i').classList.remove('fa-times');
            toggleBtn.querySelector('i').classList.add('fa-bars');
        });
    });

    // 5. Counter Animation (Intersection Observer)
    const counters = document.querySelectorAll('.counter');
    const speed = 200; // The lower the slower

    const startCounters = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = +counter.getAttribute('data-target');
                
                const updateCount = () => {
                    const count = +counter.innerText;
                    const inc = target / speed;

                    if (count < target) {
                        counter.innerText = Math.ceil(count + inc);
                        setTimeout(updateCount, 20);
                    } else {
                        counter.innerText = target + (target === 100 ? '%' : '+');
                    }
                };
                updateCount();
                observer.unobserve(counter);
            }
        });
    };

    const counterObserver = new IntersectionObserver(startCounters, {
        root: null,
        threshold: 0.7
    });

    counters.forEach(counter => counterObserver.observe(counter));

    // 6. Scroll Spy (Active Link Highlighter)
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(li => {
            li.classList.remove('active-link');
            if (li.getAttribute('href').includes(current)) {
                li.classList.add('active-link');
            }
        });
    });

});