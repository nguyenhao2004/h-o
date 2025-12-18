document.addEventListener('DOMContentLoaded', function () {
    // --- Filter Logic ---
    const filterButtons = document.querySelectorAll('#promo-filters button');
    const promoGrid = document.getElementById('promo-grid');
    const promoItems = promoGrid.querySelectorAll('article');

    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            // Update button styles
            filterButtons.forEach(btn => {
                btn.classList.remove('bg-primary', 'text-[#221a11]');
                btn.classList.add('bg-surface-dark', 'border', 'border-border-dark', 'text-white');
            });
            this.classList.add('bg-primary', 'text-[#221a11]');
            this.classList.remove('bg-surface-dark', 'border', 'border-border-dark', 'text-white');

            // Filter logic
            const filter = this.dataset.filter;
            promoItems.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.style.display = 'flex';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // --- Modal Logic ---
    const modalButtons = document.querySelectorAll('[data-modal-target]');
    const closeButtons = document.querySelectorAll('[data-modal-close]');

    function openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('hidden');
        }
    }

    function closeModal(modal) {
        if (modal) {
            modal.classList.add('hidden');
        }
    }

    modalButtons.forEach(button => {
        button.addEventListener('click', () => {
            const target = button.dataset.modalTarget;
            if (target === 'dang-ky-modal') {
                const isLoggedIn = localStorage.getItem('loggedInUser');
                window.location.href = isLoggedIn ? './canhan.html?action=register-membership' : './dangnhap.html';
            } else {
                openModal(target);
            }
        });
    });

    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modal = button.closest('.modal');
            closeModal(modal);
        });
    });
});