// ===== LIFE LINE LAB - MAIN JAVASCRIPT =====

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initNavbar();
    initAnimations();
});

// ===== NAVBAR FUNCTIONALITY =====
function initNavbar() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navbar = document.querySelector('.navbar');

    // Mobile menu toggle
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close menu when clicking nav links
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger?.classList.remove('active');
            navMenu?.classList.remove('active');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar?.classList.add('scrolled');
        } else {
            navbar?.classList.remove('scrolled');
        }
    });
}

// ===== SCROLL ANIMATIONS =====
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements
    document.querySelectorAll('.feature-card, .test-card, .step, .testimonial-card').forEach(el => {
        el.classList.add('animate-ready');
        observer.observe(el);
    });
}

// ===== LOCAL STORAGE HELPERS =====
const Storage = {
    get: function(key) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (e) {
            console.error('Error reading from localStorage:', e);
            return null;
        }
    },
    set: function(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (e) {
            console.error('Error writing to localStorage:', e);
            return false;
        }
    },
    remove: function(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (e) {
            console.error('Error removing from localStorage:', e);
            return false;
        }
    }
};

// ===== USER AUTHENTICATION =====
const Auth = {
    currentUser: null,

    init: function() {
        this.currentUser = Storage.get('currentUser');
        this.updateUI();
    },

    register: function(userData) {
        const users = Storage.get('users') || [];
        
        // Check if email exists
        if (users.find(u => u.email === userData.email)) {
            return { success: false, message: 'Email already registered' };
        }

        // Create user
        const newUser = {
            id: Date.now(),
            ...userData,
            createdAt: new Date().toISOString(),
            role: userData.role || 'patient'
        };

        users.push(newUser);
        Storage.set('users', users);

        return { success: true, message: 'Registration successful', user: newUser };
    },

    login: function(email, password) {
        const users = Storage.get('users') || [];
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            this.currentUser = user;
            Storage.set('currentUser', user);
            return { success: true, user };
        }

        return { success: false, message: 'Invalid email or password' };
    },

    logout: function() {
        this.currentUser = null;
        Storage.remove('currentUser');
        window.location.href = 'index.html';
    },

    isLoggedIn: function() {
        return this.currentUser !== null;
    },

    isAdmin: function() {
        return this.currentUser?.role === 'admin';
    },

    updateUI: function() {
        const navButtons = document.querySelector('.nav-buttons');
        if (!navButtons) return;

        if (this.isLoggedIn()) {
            const dashboardLink = this.isAdmin() ? 'admin/dashboard.html' : 'user/dashboard.html';
            navButtons.innerHTML = `
                <a href="${dashboardLink}" class="btn btn-outline">
                    <i class="fas fa-user"></i> Dashboard
                </a>
                <button onclick="Auth.logout()" class="btn btn-primary">Logout</button>
            `;
        }
    }
};

// Initialize Auth
Auth.init();

// ===== TEST DATA =====
const TestData = {
    categories: [
        { id: 'cbc', name: 'Complete Blood Count', icon: '🩸' },
        { id: 'diabetes', name: 'Blood Sugar / Diabetes', icon: '🧪' },
        { id: 'lipid', name: 'Lipid Profile', icon: '❤️' },
        { id: 'liver', name: 'Liver Function', icon: '🧠' },
        { id: 'kidney', name: 'Kidney Function', icon: '🫘' },
        { id: 'electrolytes', name: 'Electrolytes', icon: '⚡' },
        { id: 'infection', name: 'Infection & Inflammation', icon: '🦠' },
        { id: 'immunity', name: 'Immunity / Autoimmune', icon: '🛡️' },
        { id: 'hormone', name: 'Hormone Tests', icon: '🩺' },
        { id: 'vitamin', name: 'Vitamin & Mineral', icon: '🧬' },
        { id: 'cardiac', name: 'Heart-Related', icon: '🫀' },
        { id: 'coagulation', name: 'Coagulation / Clotting', icon: '🧾' },
        { id: 'cancer', name: 'Cancer / Tumor Markers', icon: '🧫' },
        { id: 'special', name: 'Special / Miscellaneous', icon: '🔬' }
    ],

    tests: [
        // Complete Blood Count
        { id: 1, name: 'Complete Blood Count (CBC)', category: 'cbc', price: 299, description: '15 Parameters' },
        { id: 2, name: 'Hemoglobin (Hb)', category: 'cbc', price: 80, description: 'Measures oxygen-carrying protein' },
        { id: 3, name: 'Total RBC Count', category: 'cbc', price: 80, description: 'Red blood cell count' },
        { id: 4, name: 'Total WBC Count', category: 'cbc', price: 80, description: 'White blood cell count' },
        { id: 5, name: 'Platelet Count', category: 'cbc', price: 80, description: 'Blood clotting cells' },
        { id: 6, name: 'Hematocrit (PCV)', category: 'cbc', price: 80, description: 'Packed cell volume' },
        { id: 7, name: 'MCV', category: 'cbc', price: 80, description: 'Mean Corpuscular Volume' },
        { id: 8, name: 'MCH', category: 'cbc', price: 80, description: 'Mean Corpuscular Hemoglobin' },
        { id: 9, name: 'MCHC', category: 'cbc', price: 80, description: 'Mean Corpuscular Hemoglobin Concentration' },
        { id: 10, name: 'RDW', category: 'cbc', price: 80, description: 'Red Cell Distribution Width' },
        { id: 11, name: 'Neutrophils', category: 'cbc', price: 60, description: 'Type of WBC' },
        { id: 12, name: 'Lymphocytes', category: 'cbc', price: 60, description: 'Type of WBC' },
        { id: 13, name: 'Monocytes', category: 'cbc', price: 60, description: 'Type of WBC' },
        { id: 14, name: 'Eosinophils', category: 'cbc', price: 60, description: 'Type of WBC' },
        { id: 15, name: 'Basophils', category: 'cbc', price: 60, description: 'Type of WBC' },

        // Blood Sugar / Diabetes
        { id: 16, name: 'Fasting Blood Sugar (FBS)', category: 'diabetes', price: 80, description: '8-12 hours fasting required' },
        { id: 17, name: 'Random Blood Sugar (RBS)', category: 'diabetes', price: 80, description: 'No fasting required' },
        { id: 18, name: 'Post-Prandial Blood Sugar (PPBS)', category: 'diabetes', price: 80, description: '2 hours after meal' },
        { id: 19, name: 'HbA1c', category: 'diabetes', price: 450, description: '3-month average blood sugar' },
        { id: 20, name: 'Oral Glucose Tolerance Test (OGTT)', category: 'diabetes', price: 350, description: 'Glucose tolerance check' },

        // Lipid Profile
        { id: 21, name: 'Lipid Profile Complete', category: 'lipid', price: 450, description: 'All cholesterol parameters' },
        { id: 22, name: 'Total Cholesterol', category: 'lipid', price: 120, description: 'Total cholesterol level' },
        { id: 23, name: 'LDL Cholesterol', category: 'lipid', price: 150, description: 'Bad cholesterol' },
        { id: 24, name: 'HDL Cholesterol', category: 'lipid', price: 150, description: 'Good cholesterol' },
        { id: 25, name: 'VLDL', category: 'lipid', price: 120, description: 'Very low density lipoprotein' },
        { id: 26, name: 'Triglycerides', category: 'lipid', price: 150, description: 'Fat in blood' },
        { id: 27, name: 'Cholesterol/HDL Ratio', category: 'lipid', price: 100, description: 'Heart risk indicator' },

        // Liver Function Tests
        { id: 28, name: 'Liver Function Test (LFT)', category: 'liver', price: 550, description: 'Complete liver panel' },
        { id: 29, name: 'SGOT (AST)', category: 'liver', price: 120, description: 'Liver enzyme' },
        { id: 30, name: 'SGPT (ALT)', category: 'liver', price: 120, description: 'Liver enzyme' },
        { id: 31, name: 'Alkaline Phosphatase (ALP)', category: 'liver', price: 120, description: 'Bone & liver enzyme' },
        { id: 32, name: 'Total Bilirubin', category: 'liver', price: 100, description: 'Jaundice indicator' },
        { id: 33, name: 'Direct Bilirubin', category: 'liver', price: 100, description: 'Conjugated bilirubin' },
        { id: 34, name: 'Indirect Bilirubin', category: 'liver', price: 100, description: 'Unconjugated bilirubin' },
        { id: 35, name: 'Total Protein', category: 'liver', price: 100, description: 'Protein level' },
        { id: 36, name: 'Albumin', category: 'liver', price: 100, description: 'Main blood protein' },
        { id: 37, name: 'Globulin', category: 'liver', price: 100, description: 'Immune proteins' },
        { id: 38, name: 'A/G Ratio', category: 'liver', price: 80, description: 'Albumin/Globulin ratio' },

        // Kidney Function Tests
        { id: 39, name: 'Kidney Function Test (KFT)', category: 'kidney', price: 450, description: 'Complete kidney panel' },
        { id: 40, name: 'Serum Creatinine', category: 'kidney', price: 120, description: 'Kidney waste product' },
        { id: 41, name: 'Blood Urea', category: 'kidney', price: 100, description: 'Protein waste' },
        { id: 42, name: 'BUN', category: 'kidney', price: 100, description: 'Blood Urea Nitrogen' },
        { id: 43, name: 'Uric Acid', category: 'kidney', price: 150, description: 'Gout indicator' },
        { id: 44, name: 'eGFR', category: 'kidney', price: 150, description: 'Kidney filtration rate' },

        // Electrolytes
        { id: 45, name: 'Electrolyte Panel', category: 'electrolytes', price: 450, description: 'Complete electrolyte check' },
        { id: 46, name: 'Sodium (Na⁺)', category: 'electrolytes', price: 120, description: 'Sodium level' },
        { id: 47, name: 'Potassium (K⁺)', category: 'electrolytes', price: 120, description: 'Potassium level' },
        { id: 48, name: 'Chloride (Cl⁻)', category: 'electrolytes', price: 120, description: 'Chloride level' },
        { id: 49, name: 'Calcium', category: 'electrolytes', price: 150, description: 'Calcium level' },
        { id: 50, name: 'Phosphorus', category: 'electrolytes', price: 150, description: 'Phosphorus level' },
        { id: 51, name: 'Magnesium', category: 'electrolytes', price: 180, description: 'Magnesium level' },

        // Infection & Inflammation
        { id: 52, name: 'ESR', category: 'infection', price: 80, description: 'Erythrocyte Sedimentation Rate' },
        { id: 53, name: 'CRP', category: 'infection', price: 350, description: 'C-Reactive Protein' },
        { id: 54, name: 'Procalcitonin', category: 'infection', price: 1200, description: 'Severe infection marker' },
        { id: 55, name: 'Blood Culture', category: 'infection', price: 800, description: 'Bacterial infection' },
        { id: 56, name: 'Widal Test', category: 'infection', price: 250, description: 'Typhoid detection' },
        { id: 57, name: 'Dengue NS1 Antigen', category: 'infection', price: 650, description: 'Early dengue detection' },
        { id: 58, name: 'Dengue IgM', category: 'infection', price: 550, description: 'Recent dengue infection' },
        { id: 59, name: 'Dengue IgG', category: 'infection', price: 550, description: 'Past dengue infection' },
        { id: 60, name: 'Malaria Parasite (MP)', category: 'infection', price: 150, description: 'Malaria detection' },
        { id: 61, name: 'Typhoid IgM', category: 'infection', price: 450, description: 'Typhoid antibodies' },

        // Immunity / Autoimmune
        { id: 62, name: 'ANA', category: 'immunity', price: 950, description: 'Antinuclear Antibodies' },
        { id: 63, name: 'Rheumatoid Factor (RF)', category: 'immunity', price: 450, description: 'Arthritis marker' },
        { id: 64, name: 'Anti-CCP', category: 'immunity', price: 1200, description: 'RA specific antibody' },
        { id: 65, name: 'Complement C3', category: 'immunity', price: 650, description: 'Immune protein' },
        { id: 66, name: 'Complement C4', category: 'immunity', price: 650, description: 'Immune protein' },

        // Hormone Tests
        { id: 67, name: 'Thyroid Profile (TSH, T3, T4)', category: 'hormone', price: 449, description: 'Complete thyroid panel' },
        { id: 68, name: 'TSH', category: 'hormone', price: 200, description: 'Thyroid Stimulating Hormone' },
        { id: 69, name: 'T3', category: 'hormone', price: 180, description: 'Triiodothyronine' },
        { id: 70, name: 'T4', category: 'hormone', price: 180, description: 'Thyroxine' },
        { id: 71, name: 'Free T3', category: 'hormone', price: 250, description: 'Free Triiodothyronine' },
        { id: 72, name: 'Free T4', category: 'hormone', price: 250, description: 'Free Thyroxine' },
        { id: 73, name: 'Insulin', category: 'hormone', price: 450, description: 'Fasting insulin level' },
        { id: 74, name: 'Cortisol', category: 'hormone', price: 550, description: 'Stress hormone' },
        { id: 75, name: 'Testosterone', category: 'hormone', price: 550, description: 'Male hormone' },
        { id: 76, name: 'Estrogen', category: 'hormone', price: 650, description: 'Female hormone' },
        { id: 77, name: 'Progesterone', category: 'hormone', price: 550, description: 'Pregnancy hormone' },
        { id: 78, name: 'Prolactin', category: 'hormone', price: 450, description: 'Breast milk hormone' },

        // Vitamin & Mineral
        { id: 79, name: 'Vitamin D (25-OH)', category: 'vitamin', price: 650, description: 'Vitamin D level' },
        { id: 80, name: 'Vitamin B12', category: 'vitamin', price: 550, description: 'B12 level' },
        { id: 81, name: 'Iron', category: 'vitamin', price: 180, description: 'Serum iron' },
        { id: 82, name: 'Ferritin', category: 'vitamin', price: 450, description: 'Iron storage' },
        { id: 83, name: 'TIBC', category: 'vitamin', price: 350, description: 'Total Iron Binding Capacity' },
        { id: 84, name: 'Transferrin Saturation', category: 'vitamin', price: 300, description: 'Iron transport' },

        // Heart-Related
        { id: 85, name: 'Cardiac Profile', category: 'cardiac', price: 1499, description: 'Complete heart panel' },
        { id: 86, name: 'Troponin I', category: 'cardiac', price: 650, description: 'Heart attack marker' },
        { id: 87, name: 'Troponin T', category: 'cardiac', price: 650, description: 'Heart attack marker' },
        { id: 88, name: 'CK-MB', category: 'cardiac', price: 450, description: 'Heart muscle enzyme' },
        { id: 89, name: 'Total CPK', category: 'cardiac', price: 350, description: 'Creatine Phosphokinase' },
        { id: 90, name: 'BNP', category: 'cardiac', price: 1200, description: 'Heart failure marker' },

        // Coagulation
        { id: 91, name: 'Coagulation Profile', category: 'coagulation', price: 650, description: 'Complete clotting panel' },
        { id: 92, name: 'PT (Prothrombin Time)', category: 'coagulation', price: 250, description: 'Clotting time' },
        { id: 93, name: 'INR', category: 'coagulation', price: 200, description: 'Warfarin monitoring' },
        { id: 94, name: 'aPTT', category: 'coagulation', price: 300, description: 'Clotting pathway' },
        { id: 95, name: 'D-Dimer', category: 'coagulation', price: 850, description: 'Blood clot marker' },

        // Cancer / Tumor Markers
        { id: 96, name: 'Tumor Marker Panel', category: 'cancer', price: 2499, description: 'Multiple cancer markers' },
        { id: 97, name: 'PSA', category: 'cancer', price: 550, description: 'Prostate cancer marker' },
        { id: 98, name: 'CA-125', category: 'cancer', price: 750, description: 'Ovarian cancer marker' },
        { id: 99, name: 'CA-19-9', category: 'cancer', price: 750, description: 'Pancreatic cancer marker' },
        { id: 100, name: 'AFP', category: 'cancer', price: 650, description: 'Liver cancer marker' },
        { id: 101, name: 'CEA', category: 'cancer', price: 650, description: 'Colon cancer marker' },

        // Special / Miscellaneous
        { id: 102, name: 'Blood Group & Rh Typing', category: 'special', price: 150, description: 'Blood type identification' },
        { id: 103, name: 'Peripheral Blood Smear', category: 'special', price: 200, description: 'Blood cell examination' },
        { id: 104, name: 'LDH', category: 'special', price: 350, description: 'Lactate Dehydrogenase' },
        { id: 105, name: 'Amylase', category: 'special', price: 350, description: 'Pancreatic enzyme' },
        { id: 106, name: 'Lipase', category: 'special', price: 450, description: 'Pancreatic enzyme' },
        { id: 107, name: 'Serum Lactate', category: 'special', price: 450, description: 'Tissue oxygen marker' },
        { id: 108, name: 'Homocysteine', category: 'special', price: 850, description: 'Heart disease risk' },
        { id: 109, name: 'G6PD Test', category: 'special', price: 550, description: 'Enzyme deficiency test' }
    ],

    packages: [
        {
            id: 'basic',
            name: 'Basic Health Checkup',
            price: 699,
            tests: [1, 16, 22, 68],
            description: 'CBC, FBS, Cholesterol, TSH'
        },
        {
            id: 'fullbody',
            name: 'Full Body Checkup',
            price: 1499,
            tests: [1, 21, 28, 39, 67, 79, 80],
            description: 'CBC, Lipid, LFT, KFT, Thyroid, Vitamins'
        },
        {
            id: 'diabetes',
            name: 'Diabetes Panel',
            price: 599,
            tests: [16, 18, 19, 39],
            description: 'FBS, PPBS, HbA1c, KFT'
        },
        {
            id: 'cardiac',
            name: 'Cardiac Risk Profile',
            price: 899,
            tests: [21, 85, 19],
            description: 'Lipid Profile, Cardiac markers, HbA1c'
        },
        {
            id: 'thyroid',
            name: 'Thyroid Profile',
            price: 449,
            tests: [67],
            description: 'TSH, T3, T4, Free T3, Free T4'
        },
        {
            id: 'vitamin',
            name: 'Vitamin Panel',
            price: 799,
            tests: [79, 80, 81, 82],
            description: 'Vitamin D, B12, Iron, Ferritin'
        }
    ],

    getTestById: function(id) {
        return this.tests.find(t => t.id === id);
    },

    getTestsByCategory: function(categoryId) {
        return this.tests.filter(t => t.category === categoryId);
    },

    getPackageById: function(id) {
        return this.packages.find(p => p.id === id);
    }
};

// ===== BOOKING SYSTEM =====
const BookingSystem = {
    cart: [],

    init: function() {
        this.cart = Storage.get('cart') || [];
        this.updateCartUI();
    },

    addToCart: function(testId) {
        const test = TestData.getTestById(testId);
        if (test && !this.cart.find(t => t.id === testId)) {
            this.cart.push(test);
            Storage.set('cart', this.cart);
            this.updateCartUI();
            showToast('Test added to cart', 'success');
        }
    },

    removeFromCart: function(testId) {
        this.cart = this.cart.filter(t => t.id !== testId);
        Storage.set('cart', this.cart);
        this.updateCartUI();
    },

    clearCart: function() {
        this.cart = [];
        Storage.set('cart', this.cart);
        this.updateCartUI();
    },

    getTotal: function() {
        return this.cart.reduce((sum, test) => sum + test.price, 0);
    },

    updateCartUI: function() {
        const cartCount = document.querySelector('.cart-count');
        const cartSummary = document.querySelector('.cart-summary');

        if (cartCount) {
            cartCount.textContent = this.cart.length;
        }

        if (cartSummary) {
            this.renderCartSummary(cartSummary);
        }
    },

    renderCartSummary: function(container) {
        if (this.cart.length === 0) {
            container.innerHTML = `
                <h3>Selected Tests</h3>
                <div class="empty-cart">
                    <i class="fas fa-shopping-cart"></i>
                    <p>No tests selected</p>
                </div>
            `;
            return;
        }

        let html = `<h3>Selected Tests (${this.cart.length})</h3><div class="cart-items">`;
        
        this.cart.forEach(test => {
            html += `
                <div class="cart-item">
                    <span class="cart-item-name">${test.name}</span>
                    <span class="cart-item-price">₹${test.price}</span>
                    <span class="cart-item-remove" onclick="BookingSystem.removeFromCart(${test.id})">
                        <i class="fas fa-times"></i>
                    </span>
                </div>
            `;
        });

        html += `</div>
            <div class="cart-total">
                <span>Total:</span>
                <span>₹${this.getTotal()}</span>
            </div>
            <button class="btn btn-primary btn-lg" style="width: 100%; margin-top: 20px;" onclick="BookingSystem.proceedToCheckout()">
                Proceed to Book
            </button>
        `;

        container.innerHTML = html;
    },

    proceedToCheckout: function() {
        if (!Auth.isLoggedIn()) {
            showToast('Please login to book tests', 'warning');
            window.location.href = 'login.html?redirect=book-test.html';
            return;
        }

        if (this.cart.length === 0) {
            showToast('Please select at least one test', 'warning');
            return;
        }

        window.location.href = 'checkout.html';
    },

    createBooking: function(bookingData) {
        const bookings = Storage.get('bookings') || [];
        
        const newBooking = {
            id: 'BK' + Date.now(),
            ...bookingData,
            tests: [...this.cart],
            total: this.getTotal(),
            status: 'pending',
            createdAt: new Date().toISOString(),
            userId: Auth.currentUser.id
        };

        bookings.push(newBooking);
        Storage.set('bookings', bookings);

        // Clear cart
        this.clearCart();

        // Send notification
        NotificationSystem.add({
            userId: Auth.currentUser.id,
            title: 'Booking Confirmed',
            message: `Your booking #${newBooking.id} has been confirmed. We will contact you shortly.`,
            type: 'success'
        });

        return newBooking;
    }
};

// ===== NOTIFICATION SYSTEM =====
const NotificationSystem = {
    add: function(notification) {
        const notifications = Storage.get('notifications') || [];
        
        const newNotification = {
            id: Date.now(),
            ...notification,
            read: false,
            createdAt: new Date().toISOString()
        };

        notifications.unshift(newNotification);
        Storage.set('notifications', notifications);

        return newNotification;
    },

    getByUser: function(userId) {
        const notifications = Storage.get('notifications') || [];
        return notifications.filter(n => n.userId === userId);
    },

    markAsRead: function(notificationId) {
        const notifications = Storage.get('notifications') || [];
        const notification = notifications.find(n => n.id === notificationId);
        
        if (notification) {
            notification.read = true;
            Storage.set('notifications', notifications);
        }
    },

    getUnreadCount: function(userId) {
        return this.getByUser(userId).filter(n => !n.read).length;
    }
};

// ===== REPORT SYSTEM =====
const ReportSystem = {
    upload: function(bookingId, reportData) {
        const reports = Storage.get('reports') || [];
        
        const newReport = {
            id: 'RPT' + Date.now(),
            bookingId,
            ...reportData,
            uploadedAt: new Date().toISOString(),
            uploadedBy: Auth.currentUser.id
        };

        reports.push(newReport);
        Storage.set('reports', reports);

        // Update booking status
        const bookings = Storage.get('bookings') || [];
        const booking = bookings.find(b => b.id === bookingId);
        
        if (booking) {
            booking.status = 'completed';
            booking.reportId = newReport.id;
            Storage.set('bookings', bookings);

            // Notify patient
            NotificationSystem.add({
                userId: booking.userId,
                title: 'Report Ready',
                message: `Your test report for booking #${bookingId} is now ready. You can download it from your dashboard.`,
                type: 'success'
            });
        }

        return newReport;
    },

    getByBooking: function(bookingId) {
        const reports = Storage.get('reports') || [];
        return reports.find(r => r.bookingId === bookingId);
    },

    getByUser: function(userId) {
        const bookings = Storage.get('bookings') || [];
        const userBookings = bookings.filter(b => b.userId === userId);
        const reports = Storage.get('reports') || [];
        
        return reports.filter(r => userBookings.find(b => b.id === r.bookingId));
    }
};

// ===== TOAST NOTIFICATIONS =====
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;

    // Add toast styles if not already present
    if (!document.querySelector('#toast-styles')) {
        const styles = document.createElement('style');
        styles.id = 'toast-styles';
        styles.textContent = `
            .toast {
                position: fixed;
                bottom: 20px;
                right: 20px;
                padding: 15px 25px;
                border-radius: 8px;
                color: white;
                display: flex;
                align-items: center;
                gap: 10px;
                animation: slideIn 0.3s ease, slideOut 0.3s ease 2.7s;
                z-index: 9999;
                box-shadow: 0 4px 12px rgba(0,0,0,0.2);
            }
            .toast-success { background: #198754; }
            .toast-error { background: #dc3545; }
            .toast-warning { background: #ffc107; color: #333; }
            .toast-info { background: #0dcaf0; }
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(styles);
    }

    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

// ===== UTILITY FUNCTIONS =====
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-IN', options);
}

function formatDateTime(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString('en-IN', options);
}

function formatCurrency(amount) {
    return '₹' + amount.toLocaleString('en-IN');
}

function getInitials(name) {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}

// Initialize Booking System
BookingSystem.init();

// ===== CREATE DEFAULT ADMIN USER =====
(function createDefaultAdmin() {
    const users = Storage.get('users') || [];
    
    if (!users.find(u => u.role === 'admin')) {
        const adminUser = {
            id: 1,
            name: 'Admin',
            email: 'admin@lifelinelab.com',
            password: 'admin123',
            phone: '9876543210',
            role: 'admin',
            createdAt: new Date().toISOString()
        };
        users.push(adminUser);
        Storage.set('users', users);
    }
})();
