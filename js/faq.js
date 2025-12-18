document.addEventListener('DOMContentLoaded', function () {
    const searchInput = document.getElementById('faq-search-input');
    const faqItems = document.querySelectorAll('.faq-item');
    const filterTabs = document.querySelectorAll('.faq-filter-tab');
    const noResultsMessage = document.getElementById('no-results-message');

    let activeFilter = 'dat-hang'; // Mặc định tab "Đặt hàng" là active

    // --- Chức năng tìm kiếm và lọc ---
    function filterFAQs() {
        const searchTerm = searchInput ? searchInput.value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") : "";
        let hasVisibleItems = false;

        faqItems.forEach(item => {
            const itemText = item.textContent.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
            const itemCategory = item.dataset.category;

            const matchesSearch = itemText.includes(searchTerm);
            const matchesCategory = (activeFilter === 'all' || itemCategory === activeFilter);

            if (matchesSearch && matchesCategory) {
                item.style.display = 'block';
                hasVisibleItems = true;
            } else {
                item.style.display = 'none';
            }
        });

        if (noResultsMessage) {
            noResultsMessage.style.display = hasVisibleItems ? 'none' : 'block';
        }
    }

    if (searchInput) {
        searchInput.addEventListener('input', filterFAQs);
    }

    // --- Chức năng lọc theo tab ---
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Cập nhật trạng thái active cho tab
            filterTabs.forEach(t => {
                t.classList.remove('border-b-primary', 'text-white');
                t.classList.add('border-b-transparent', 'text-text-secondary');
            });
            this.classList.add('border-b-primary', 'text-white');
            this.classList.remove('border-b-transparent', 'text-text-secondary');

            activeFilter = this.dataset.filter;
            filterFAQs();
        });
    });

    // Khởi tạo bộ lọc khi tải trang để hiển thị tab mặc định
    filterFAQs();

    // --- Chức năng cho các nút CTA ---
    const chatButton = document.getElementById('chat-online-btn');
    const emailButton = document.getElementById('email-support-btn');

    if (chatButton) {
        chatButton.addEventListener('click', () => {
            alert('Chức năng "Chat trực tuyến" đang được phát triển. Vui lòng quay lại sau!');
        });
    }

    if (emailButton) {
        emailButton.addEventListener('click', () => {
            window.location.href = 'mailto:support@cafenight.vn';
        });
    }
});