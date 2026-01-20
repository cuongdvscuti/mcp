// UI/UX Testing Demo - JavaScript

document.addEventListener('DOMContentLoaded', () => {
    initTabs();
    initAccordion();
    initModal();
    initForm();
    initProgress();
    initToasts();
    initNavigation();
});

// ==================== TABS ====================
function initTabs() {
    const tabs = document.querySelectorAll('.tab');
    const panels = document.querySelectorAll('.tab-panel');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetId = tab.dataset.tab;

            // Update tabs
            tabs.forEach(t => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');

            // Update panels
            panels.forEach(panel => {
                panel.classList.remove('active');
                if (panel.id === targetId) {
                    panel.classList.add('active');
                }
            });
        });
    });
}

// ==================== ACCORDION ====================
function initAccordion() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const isOpen = item.classList.contains('open');

            // Close all items
            document.querySelectorAll('.accordion-item').forEach(i => {
                i.classList.remove('open');
                i.querySelector('.accordion-header').setAttribute('aria-expanded', 'false');
            });

            // Open clicked item if it was closed
            if (!isOpen) {
                item.classList.add('open');
                header.setAttribute('aria-expanded', 'true');
            }
        });
    });
}

// ==================== MODAL ====================
function initModal() {
    const modal = document.getElementById('modal');
    const openBtn = document.getElementById('openModalBtn');
    const closeBtn = document.getElementById('closeModalBtn');
    const overlay = modal.querySelector('.modal-overlay');
    const confirmBtn = document.getElementById('modalConfirmBtn');
    const cancelBtn = document.getElementById('modalCancelBtn');

    function openModal() {
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        closeBtn.focus();
    }

    function closeModal() {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
        openBtn.focus();
    }

    openBtn.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);
    confirmBtn.addEventListener('click', () => {
        showToast('Xác nhận thành công!', 'success');
        closeModal();
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });
}

// ==================== FORM ====================
function initForm() {
    const form = document.getElementById('demoForm');
    const formResult = document.getElementById('formResult');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Validate form
        const fullName = document.getElementById('fullName');
        const email = document.getElementById('email');
        const message = document.getElementById('message');
        const terms = document.getElementById('terms');

        let isValid = true;

        // Clear previous errors
        clearErrors();

        // Validate full name
        if (fullName.value.trim().length < 2) {
            showError('fullName', 'Họ và tên phải có ít nhất 2 ký tự');
            isValid = false;
        }

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value)) {
            showError('email', 'Email không hợp lệ');
            isValid = false;
        }

        // Validate message
        if (message.value.trim().length < 10) {
            showError('message', 'Nội dung phải có ít nhất 10 ký tự');
            isValid = false;
        }

        // Validate terms
        if (!terms.checked) {
            showToast('Vui lòng đồng ý với điều khoản sử dụng', 'error');
            isValid = false;
        }

        if (isValid) {
            // Show success
            formResult.classList.remove('hidden', 'error');
            formResult.textContent = 'Form đã được gửi thành công! Cảm ơn bạn đã liên hệ.';
            showToast('Gửi form thành công!', 'success');

            // Reset form after delay
            setTimeout(() => {
                form.reset();
                formResult.classList.add('hidden');
            }, 3000);
        } else {
            formResult.classList.remove('hidden');
            formResult.classList.add('error');
            formResult.textContent = 'Vui lòng kiểm tra lại các trường bị lỗi.';
        }
    });

    form.addEventListener('reset', () => {
        clearErrors();
        formResult.classList.add('hidden');
    });
}

function showError(fieldId, message) {
    const errorEl = document.getElementById(`${fieldId}Error`);
    if (errorEl) {
        errorEl.textContent = message;
    }
    const inputEl = document.getElementById(fieldId);
    if (inputEl) {
        inputEl.style.borderColor = 'var(--danger-color)';
    }
}

function clearErrors() {
    document.querySelectorAll('.error-message').forEach(el => {
        el.textContent = '';
    });
    document.querySelectorAll('input, textarea').forEach(el => {
        el.style.borderColor = '';
    });
}

// ==================== PROGRESS BAR ====================
function initProgress() {
    const progressFill = document.getElementById('progressFill');
    const startBtn = document.getElementById('startProgressBtn');
    let progress = 0;
    let interval = null;

    startBtn.addEventListener('click', () => {
        if (interval) {
            clearInterval(interval);
        }

        progress = 0;
        progressFill.style.width = '0%';
        startBtn.textContent = 'Đang chạy...';
        startBtn.disabled = true;

        interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                startBtn.textContent = 'Hoàn tất!';
                setTimeout(() => {
                    startBtn.textContent = 'Bắt đầu Progress';
                    startBtn.disabled = false;
                }, 1500);
            }
            progressFill.style.width = `${progress}%`;
        }, 200);
    });
}

// ==================== TOAST NOTIFICATIONS ====================
function initToasts() {
    const successBtn = document.getElementById('successToastBtn');
    const warningBtn = document.getElementById('warningToastBtn');
    const errorBtn = document.getElementById('errorToastBtn');

    successBtn.addEventListener('click', () => {
        showToast('Thao tác thành công!', 'success');
    });

    warningBtn.addEventListener('click', () => {
        showToast('Cảnh báo: Hãy kiểm tra lại!', 'warning');
    });

    errorBtn.addEventListener('click', () => {
        showToast('Có lỗi xảy ra!', 'error');
    });
}

function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;

    container.appendChild(toast);

    // Remove toast after 3 seconds
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

// ==================== NAVIGATION ====================
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const heroGetStarted = document.getElementById('getStartedBtn');
    const heroLearnMore = document.getElementById('learnMoreBtn');

    // Smooth scroll for nav links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }

            // Update active state
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // Hero buttons
    heroGetStarted.addEventListener('click', () => {
        document.getElementById('form').scrollIntoView({ behavior: 'smooth' });
    });

    heroLearnMore.addEventListener('click', () => {
        document.getElementById('features').scrollIntoView({ behavior: 'smooth' });
    });

    // Update active nav on scroll
    window.addEventListener('scroll', () => {
        const sections = ['home', 'features', 'form', 'interactive', 'data'];
        let currentSection = '';

        sections.forEach(sectionId => {
            const section = document.getElementById(sectionId);
            if (section) {
                const rect = section.getBoundingClientRect();
                if (rect.top <= 100 && rect.bottom >= 100) {
                    currentSection = sectionId;
                }
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });
}

// ==================== UTILITY FUNCTIONS ====================

// Expose functions for testing
window.UITestHelpers = {
    showToast,
    showError,
    clearErrors,

    // Get form data
    getFormData: () => {
        const form = document.getElementById('demoForm');
        return new FormData(form);
    },

    // Check if modal is open
    isModalOpen: () => {
        return !document.getElementById('modal').classList.contains('hidden');
    },

    // Get active tab
    getActiveTab: () => {
        const activeTab = document.querySelector('.tab.active');
        return activeTab ? activeTab.dataset.tab : null;
    },

    // Get progress value
    getProgress: () => {
        const progressFill = document.getElementById('progressFill');
        return parseInt(progressFill.style.width) || 0;
    },

    // Simulate form submission
    submitForm: () => {
        document.getElementById('demoForm').dispatchEvent(new Event('submit'));
    },

    // Open accordion by index
    openAccordion: (index) => {
        const headers = document.querySelectorAll('.accordion-header');
        if (headers[index]) {
            headers[index].click();
        }
    },

    // Switch tab
    switchTab: (tabId) => {
        const tab = document.querySelector(`[data-tab="${tabId}"]`);
        if (tab) {
            tab.click();
        }
    }
};

console.log('UI/UX Testing Demo loaded successfully!');
console.log('Use window.UITestHelpers for testing utilities.');
