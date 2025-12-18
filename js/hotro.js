document.addEventListener('DOMContentLoaded', function () {
    const searchInput = document.getElementById('faq-search-input');
    const faqItems = document.querySelectorAll('.faq-item');
    const noResultsMessage = document.getElementById('no-results-message');
    const topicCards = document.querySelectorAll('#topic-cards > div');
    const faqListSection = document.getElementById('faq-list');

    let activeFilter = 'all'; // Mặc định hiển thị tất cả

    // --- Chức năng tìm kiếm ---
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

        // Hiển thị hoặc ẩn thông báo không có kết quả
        if (noResultsMessage) {
            noResultsMessage.style.display = hasVisibleItems ? 'none' : 'block';
        }
    }

    if (searchInput) {
        searchInput.addEventListener('input', filterFAQs);
    }

    // --- Chức năng lọc khi nhấn vào thẻ chủ đề ---
    topicCards.forEach(card => {
        card.addEventListener('click', function() {
            activeFilter = this.dataset.filter;
            filterFAQs();

            // Cuộn đến khu vực câu hỏi thường gặp
            if (faqListSection) {
                faqListSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }

            // Cập nhật trạng thái active cho card
            topicCards.forEach(c => c.classList.remove('ring-2', 'ring-primary'));
            this.classList.add('ring-2', 'ring-primary');
        });
    });

    // Khởi tạo bộ lọc khi tải trang (nếu cần)
    // filterFAQs();


    // --- Chức năng cho các nút CTA ---
    const chatButton = document.getElementById('chat-now-btn');
    const callButton = document.getElementById('call-now-btn');
    const emailButton = document.getElementById('email-now-btn');

    if (chatButton) {
        chatButton.addEventListener('click', () => {
            alert('Chức năng "Chat ngay" đang được phát triển. Vui lòng quay lại sau!');
        });
    }

    if (callButton) {
        callButton.addEventListener('click', () => {
            alert('Vui lòng gọi đến hotline 1900 1234 để được hỗ trợ trực tiếp.');
        });
    }

    if (emailButton) {
        emailButton.addEventListener('click', () => {
            window.location.href = 'mailto:support@cafenight.vn';
        });
    }
});