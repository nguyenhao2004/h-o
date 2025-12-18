document.addEventListener('DOMContentLoaded', () => {
    // --- Global Functions ---

    // Function to create a toast notification
    const createToast = (message, type = 'success') => {
        const toastContainer = document.getElementById('toast-container');
        if (!toastContainer) return;

        const icons = {
            success: 'check_circle',
            error: 'error',
            info: 'info'
        };

        const colors = {
            success: 'bg-green-500',
            error: 'bg-red-500',
            info: 'bg-blue-500'
        };

        const toast = document.createElement('div');
        toast.className = `flex items-center gap-3 ${colors[type]} text-white text-sm font-medium px-4 py-3 rounded-lg shadow-lg transform-gpu transition-all duration-300 translate-x-full opacity-0`;
        toast.innerHTML = `
            <span class="material-symbols-outlined">${icons[type]}</span>
            <span>${message}</span>
        `;

        toastContainer.appendChild(toast);

        // Animate in
        setTimeout(() => {
            toast.classList.remove('translate-x-full', 'opacity-0');
            toast.classList.add('translate-x-0', 'opacity-100');
        }, 100);

        // Animate out and remove
        setTimeout(() => {
            toast.classList.add('opacity-0', 'translate-y-4');
            toast.addEventListener('transitionend', () => toast.remove());
        }, 3000);
    };

    // Function to check login status and update UI
    const checkLoginStatus = () => {
        const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
        const personalAccountLink = document.getElementById('personal-account-link');
        const userAvatarSrc = localStorage.getItem('userAvatar');

        if (loggedInUser && personalAccountLink) {
            // User is logged in, update the link and icon
            personalAccountLink.href = './html/canhan.html';
            const iconElement = personalAccountLink.querySelector('span');
            const buttonElement = personalAccountLink.querySelector('button');

            if (userAvatarSrc) {
                // If avatar exists, show it
                buttonElement.innerHTML = `<img src="${userAvatarSrc}" alt="User Avatar" class="w-full h-full object-cover rounded-xl">`;
            } else if (iconElement) {
                // If no avatar, keep the default person icon
                iconElement.textContent = 'account_circle';
            }
        } else if (personalAccountLink) {
            // User is not logged in, ensure it points to login page
            personalAccountLink.href = './html/dangnhap.html';
        }
    };

    // --- Cart Management ---
    const getCart = () => {
        const cart = localStorage.getItem('shoppingCart');
        return cart ? JSON.parse(cart) : [];
    };

    const saveCart = (cart) => {
        localStorage.setItem('shoppingCart', JSON.stringify(cart));
        updateCartCount();
    };

    const addToCart = (product, quantity = 1) => {
        const cart = getCart();
        const existingProduct = cart.find(item => item.id === product.id);

        if (existingProduct) {
            existingProduct.quantity += quantity;
        } else {
            cart.push({ ...product, quantity });
        }

        saveCart(cart);
    };

    const updateCartCount = () => {
        const cart = getCart();
        const cartCountElement = document.getElementById('cart-count');
        if (cartCountElement) {
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            cartCountElement.textContent = totalItems;
            cartCountElement.style.display = totalItems > 0 ? 'flex' : 'none';
        }
    };

    // --- Product Database ---
    const allProducts = {
        'latte-da-xay': { id: 'latte-da-xay', name: 'Latte Đá Xay', type: 'drink', category: 'coffee', price: '45.000đ', rating: '4.8', reviews: '120', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCUQvY7i3w4AewJ7-77BhhbPPCUAXvWIRgfibkpxcAq1Iyq6F-BbSLsRFdDT6Qy3zS2XhkpnvLj_cqUL5YFwp52hCrAA_CjfIQEDsn_cCJreYtX_PcIp6g_bOHNF5Peg8A7Gqtwq3fNVSfiLdP8uk69B7sDbSWzO2JtQdZ_YWBLu1Uw5oTA8j_yt-2mpta_hxIWIpGjO4x2ZAT6jJKNM0soSGDgATOBebQFasvKA7D-mYO5MbQTmF2vhWbzjb3dgByahUirCt5rOmst', description: 'Một sự pha trộn tinh tế giữa espresso đậm đà, sữa tươi và đá xay mịn, được phủ một lớp kem béo ngậy. Hoàn hảo cho một ngày nóng bức.' },
        'banh-croissant': { id: 'banh-croissant', name: 'Bánh Croissant', type: 'food', category: 'pastry', price: '35.000đ', rating: '4.9', reviews: '85', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB_9xhD6ITSLFgXfH-fTdEVsNo42vi8b6kjSk19XXXcKaqU3xU3W2faSj0hc2Ww6KijKkMNrakVe4q9Od_Pfd-a_sAWBHlFAD-Fvdlr59BvFAmBVov7AtFmi0tNuQ0zYEvdIQHZ3YV_gG0bWJJWBwVmIXtgGxrn9PAAx4i4c9CzDkdRouMnyxVp2z0We2wYvlU8D-y1T0HkfAc-dYd1vs8gqUrrBfJv9k_HTPCbrCcVzhMzZ5hGn6slammoHTOeDlxGYA4MyNyUlX9f', description: 'Vỏ bánh ngàn lớp giòn tan, thơm lừng mùi bơ Pháp cao cấp. Thích hợp để bắt đầu một buổi sáng tràn đầy năng lượng hoặc một bữa ăn nhẹ buổi chiều.' },
        'espresso-dam-da': { id: 'espresso-dam-da', name: 'Espresso Đậm Đà', type: 'drink', category: 'coffee', price: '40.000đ', rating: '5.0', reviews: '200', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGtb6ix76xzZl6NWvFcw0HRGJgfxlSG4zL7PG4Iw1wsCxPtLP0fPk0FcKkvyJLdaPxyWC_7N63rbZPc2xSk-eVpe_4WYbOQv2Q6Y1RT7XbXFoLKZ_Uoo0xU0I9Q9ZYB_zqeAjgoxTTvASFCuhdklsD35LsFlEEu41mGN_zv61-2S7l6RqewTA4aX53n2ayEUPtISGLR87aGCk8YPSKdmsIV-Iwuj5UqYJiO6OKXUuewgJjEE0SyZJww6JMOUqqj3nNYGS98gBGHJvN', description: 'Chiết xuất từ những hạt cà phê Robusta và Arabica thượng hạng, mang lại một tách espresso với lớp crema dày và hương vị đậm đà khó quên.' },
        'tra-dao-cam-sa': { id: 'tra-dao-cam-sa', name: 'Trà Đào Cam Sả', type: 'drink', category: 'tea', price: '50.000đ', rating: '4.7', reviews: '98', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZUE8XAW17SIDj7sjJQhqU6svewoTIrXa40MRrdWaRnzkHY5h1HJGmYP0s_he5sCZwuCt7FdgIEkJeIkvYlr3rRuW0d7vJcvnS2969hBuYzcYl_oqdQHIKkiNu4oGUWD6tZbt1IvMbAidKw5xq383tA45WBfBsvFtopg9Ohr1FyN5nkqXxq7i-qgQ6OVe6cc66haNRcTThjhIVo-HRIsAymHHfMFU9OsXMUbDtlVIKx4hKvX_2IVoV8HNYBAEZJk5ak0mRmyl2_sAg', description: 'Sự kết hợp thanh mát giữa trà đen, những miếng đào mọng nước, lát cam tươi và hương sả thơm dịu, giúp giải nhiệt và thư giãn tức thì.' },
        'banh-tiramisu': { id: 'banh-tiramisu', name: 'Bánh Tiramisu', type: 'food', category: 'pastry', price: '55.000đ', rating: '4.9', reviews: '156', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCtuBhQWzpetiI4AaCVbwvTZJRNr-dABf4L45WjGpQpkNY8c_FQxYvP5uifXLe05vaamMkRzQo3H_aj_jedzaZdtHR-b3Rq9IlMGpv1OatoTktQ18eJxahscK89yEOMzGC8A_CvXA5GmpqsdxvVwiy4nhfR5kRJ2zFvioG--77X-8EkbyWE8EvpDAa4-PAcH7EzBqdYX-vcCoOm77wE1qJedsvOo-VL4OcFBhmTbE2eR6LK_vCsA-HHNFcQA-JjgNGJv9Osy4hfyRMg', description: 'Chiếc bánh kinh điển từ Ý với các lớp bánh sampa nhúng cà phê, xen kẽ với kem phô mai mascarpone mềm mịn và bột cacao phủ trên cùng.' },
        'sinh-to-bo': { id: 'sinh-to-bo', name: 'Sinh tố Bơ', type: 'drink', category: 'smoothie', price: '60.000đ', rating: '4.6', reviews: '76', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAf79njUGAwVtvwWcbNQCBMaX1bFUFQ8N7Hsqz2Ny3_YAm2thmjzD4YXwN2AVjc9mwXwAHd2bmiH8pFHrGBmNcgJoE5qUB5pP5NNDc2pAz4FrdZKmP-xiRfN5SQIdwpkkyg6jDURsTrWZ8ahcf0TWPboRB6BjPo7Pxs3nF8KHclHvcKnqaVSuB9sKn0nh3EBVXAr5sqX4x0BhmVLJAiAp-9xgW-eauevhK6KQz2x2pjEFadhwvQaX_Z8ZtSkjjKjBrNFAeLTaOvVqiF', description: 'Sinh tố bơ sánh mịn, béo ngậy từ những quả bơ sáp tươi ngon, kết hợp với sữa đặc và sữa tươi tạo nên một thức uống bổ dưỡng và ngon miệng.' },
        'ca-phe-sua': { id: 'ca-phe-sua', name: 'Cà phê Sữa', type: 'drink', category: 'coffee', price: '35.000đ', rating: '4.9', reviews: '340', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCvH6XHIYsGvaPHY8eUowfqCvYu5ish9TEB0K27XyxaWYcp5zNkaDMv1t7Jqd9kNcSBLIrocVXEkEZOkIRid2ptBKTjKZElV6-e5P0qw6QK9UfOGJcAmHNovhXKnJOEX35wKbtsvqeh5szsrW6YYmOXlhfuq7mlecuJK1iZTbZ1w4NgTHpMI64VPiU7HoneWFpbK_6qgoN6F5pmCiHs824u7n9NrV7cy7iSBmmI1HWNhDyUKC33ivjriW7D2XSl51D_iqdo1pSo_hk1', description: 'Hương vị cà phê Việt Nam truyền thống, đậm đà từ phin, hòa quyện với vị ngọt béo của sữa đặc, mang lại sự tỉnh táo cho ngày dài.' },
        'tra-chanh-tuoi': { id: 'tra-chanh-tuoi', name: 'Trà Chanh Tươi', type: 'drink', category: 'tea', price: '40.000đ', rating: '4.5', reviews: '112', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCXp-0WahkqvBe2lhHjsGxswBB8SMYdmj0IdqezK1noz3LAIALBgjrJH0IsLUnfWpuZrfsX0JO75DBIGmmFNvQFArfcfUoFeqwUu-bMiBk6XoVas4HEET-b3WjX_miR3ZGDgLMzd1oiQWc2s4pwyncatVO10AcNL707ZOLXo2nQy6jvL8zhIkqo80RyJwut6B6r8t_60QZeoPD9ZYvRl3tsgpO_tl0NvJzdqE7TEk1Qyl711IBm10GHSkRgdlqYB5WW4tkPre26L8xr', description: 'Một lựa chọn giải khát cổ điển nhưng không bao giờ lỗi thời. Trà chanh tươi mát, chua ngọt hài hòa, đánh tan cơn khát mùa hè.' },
        'sandwich-kep': { id: 'sandwich-kep', name: 'Sandwich Kẹp', type: 'food', category: 'snack', price: '45.000đ', rating: '4.7', reviews: '54', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGcKwoJFhSGS-mWtl04jXgJU5KfWTiS9zQLe_8jYl336VboRFd3FRa838bDD72j0aLofB6aLT0ORs_KNINoWjAwgn9N1Uk0uanzKqXRZ9HY-ExOynA_pM1xzfNR2h0908CdUCJApCXqv-fPCZ6Wd63sfM1NhP8n1hfU5hEOhFKGlj2JT_MbayAUq0oQACl-clPnjbmKXRiPo_6EShHXdZ6xqagizntoUySPvvv0_r6-ZErwatz8mZkCmUNr0AtVaelhKjWDnOq8UMy', description: 'Bữa ăn nhanh gọn nhưng đầy đủ dinh dưỡng với bánh mì sandwich, thịt nguội, phô mai, rau diếp và cà chua tươi ngon.' },
        'mojito-bac-ha': { id: 'mojito-bac-ha', name: 'Mojito Bạc Hà', type: 'drink', category: 'cocktail', price: '55.000đ', rating: '4.8', reviews: '67', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2JlOIMOFvUeZcLwsRba935fXdjMzC4kHwDYVq8yy6MY6ms-Fd4Yiu01hamUM0EAsHLnGEN8-DWQMYL8AAFOB0BwrRdkg7DlO154uKoC-7VtK813_NqQG44d_J904ZH-2osvMVBAcglCGLrfCp6_guRw5F1dtGogVwVdCw8u95OCO83nnuwoKOcxHt73SHXZGcYGf9QqiHQgoedDWOjqPf0Rt9VpgGpyA4XJVBsE0jvZhEwmRdYZY9Yqtud8VQAgxuYbDHeoMWe_GH', description: 'Thức uống giải nhiệt sảng khoái với sự kết hợp của chanh tươi, lá bạc hà, và soda. Có thể thêm một chút rượu rum để tăng phần hứng khởi.' },
        'tra-vai': { id: 'tra-vai', name: 'Trà Vải', type: 'drink', category: 'tea', price: '50.000đ', rating: '4.8', reviews: '95', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-jB_2X_p_i-a-c-k-e-d-f-o-r-m-a-t', alt: 'Ly trà vải mát lạnh', description: 'Hương thơm ngọt ngào của quả vải tươi kết hợp với nền trà ô long thanh mát, mang lại một thức uống giải nhiệt tuyệt vời cho mùa hè.' },
        'khoai-tay-chien': { id: 'khoai-tay-chien', name: 'Khoai Tây Chiên', type: 'food', category: 'snack', price: '35.000đ', rating: '4.6', reviews: '120', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDf4l42EhgdGljWN2dSIgW2V4qgTeQ5_RYqNnIAz3sp-XSCVg9lFyWenuYA0Zvde2pTPUY9tthGxBFwfQ7ZH6BZkMQwi7PlerYiYUg5l1X4au5LWX3PR-0tsFh2frUjHJPkk0UrsLy76iaGHOef12SLb3hQ9mkKfip0h1n1fmrGSrqreZw5LXRPVWRs_n-HQOVz6xr6MubpaXG62oY-uahLy9PCbzm-4Zt82YcMlD15dNCsq8hw0EJ7AiiMARZu2Ompl5U7_FfLFTA6', alt: 'Đĩa khoai tây chiên giòn rụm', description: 'Từng miếng khoai tây vàng ươm, giòn rụm bên ngoài và mềm xốp bên trong. Món ăn vặt không thể thiếu khi tụ tập bạn bè.' },
        'banh-cupcake': { id: 'banh-cupcake', name: 'Bánh Cupcake Socola', type: 'food', category: 'pastry', price: '40.000đ', rating: '4.9', reviews: '88', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBu2-h-IuGz-9S20OdGyNzfH2xIkTv9tK__oy_gkssfFsw00TcMjQTZITcR39l2IzA6swrLlvbVP89PSjtAlMXbdex1B3IA8XbOKkS7jZccj_8IqTZ_gz8lmceHZa6kj80jsTr-3eWwEOsTyUl3obee5VF4XItsw-481ZO0z5JYcw8NAebS8I8CqMFhT6A9qwJVDt4U2Kbmvkh99WFSjUzbrQFRHh0e9BzksYISvOmGKSdBZ3B9B28Zr1mi4fUpQeDFRln3U9fr6WMG', alt: 'Bánh cupcake socola ngọt ngào', description: 'Cốt bánh socola ẩm mịn, kết hợp với lớp kem bơ socola béo ngậy. Một món tráng miệng ngọt ngào và hấp dẫn.' },
    };

    // --- Page-Specific Logic ---

    // Function to handle index page logic
    const handleIndexPage = () => {
        // "Load More" functionality
        const searchInput = document.querySelector('input[placeholder="Tìm món ăn hoặc đồ uống..."]');
        const loadMoreButton = document.getElementById('load-more-menu');
        const menuGrid = document.getElementById('menu-grid');
        const loadMoreContainer = document.getElementById('load-more-container');
        const filterButtons = document.querySelectorAll('#menu-filters button');

        // Store the currently active filter
        let activeFilter = 'all';

        if (loadMoreButton && menuGrid) {
            loadMoreButton.addEventListener('click', function () {
                loadMoreButton.innerHTML = 'Đang tải...';
                loadMoreButton.disabled = true;

                const newProducts = ['tra-vai', 'khoai-tay-chien', 'banh-cupcake'].map(id => allProducts[id]);

                setTimeout(() => {
                    newProducts.forEach(product => {
                        const productHTML = `
                            <a href="./html/chitiet.html?id=${product.id}" data-id="${product.id}" data-category="${product.category}" class="bg-surface-dark rounded-xl overflow-hidden group hover:ring-2 hover:ring-primary/50 transition-all duration-300 flex flex-col">
                                <div class="aspect-square bg-cover bg-center relative overflow-hidden" data-alt="${product.alt}" style='background-image: url("${product.image}");'>
                                    <button class="absolute top-3 right-3 bg-black/40 backdrop-blur-sm p-2 rounded-full text-white hover:bg-primary transition-colors opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 duration-300">
                                        <span class="material-symbols-outlined text-[20px]">favorite</span>
                                    </button>
                                </div>
                                <div class="p-4 flex flex-col flex-grow">
                                    <h4 class="text-white font-semibold text-base mb-1 truncate">${product.name}</h4>
                                    <div class="flex items-center gap-1 mb-3">
                                        <span class="material-symbols-outlined text-yellow-400 text-[14px] fill-current">star</span>
                                        <span class="text-xs text-gray-400">${product.rating} (${product.reviews})</span>
                                    </div>
                                    <div class="mt-auto flex items-center justify-between">
                                        <span class="text-primary font-bold text-lg">${product.price}</span>
                                        <button data-action="add-to-cart" class="bg-[#483623] hover:bg-primary text-white p-2 rounded-lg transition-colors">
                                            <span class="material-symbols-outlined text-[20px]">add</span>
                                        </button>
                                    </div>
                                </div>
                            </a>
                        `;
                        menuGrid.insertAdjacentHTML('beforeend', productHTML);
                    });

                    if (loadMoreContainer) {
                        loadMoreContainer.style.display = 'none';
                    }

                    // After adding new products, re-apply the current filters
                    applyFilters();
                }, 1000);
            });
        }

        // --- Combined Filtering and Searching Function ---
        const applyFilters = () => {
            const searchTerm = searchInput.value.toLowerCase().trim();
            // Re-query all cards every time to include newly loaded ones
            const allProductCards = document.querySelectorAll('#menu-grid a');

            allProductCards.forEach(card => {
                const category = card.dataset.category;
                const name = card.querySelector('h4').textContent.toLowerCase();

                const categoryMatch = activeFilter === 'all' || activeFilter === category;
                const searchMatch = name.includes(searchTerm);

                if (categoryMatch && searchMatch) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        };

        // --- Event Listeners ---

        // Menu filtering buttons
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                activeFilter = button.dataset.filter;

                // Update button styles
                filterButtons.forEach(btn => {
                    btn.classList.remove('bg-primary', 'text-white', 'shadow-lg', 'shadow-primary/20');
                    btn.classList.add('bg-surface-dark', 'text-gray-300', 'hover:bg-[#3e3226]', 'hover:text-white');
                });
                button.classList.add('bg-primary', 'text-white', 'shadow-lg', 'shadow-primary/20');
                button.classList.remove('bg-surface-dark', 'text-gray-300', 'hover:bg-[#3e3226]', 'hover:text-white');

                applyFilters();
            });
        });

        // Search input
        if (searchInput) {
            searchInput.addEventListener('input', applyFilters);
        }

        // "Add to cart" toast notification
        if (menuGrid) {
            menuGrid.addEventListener('click', (e) => {
                const addButton = e.target.closest('[data-action="add-to-cart"]');
                if (addButton) {
                    // Check if user is logged in
                    if (!localStorage.getItem('loggedInUser')) {
                        e.preventDefault(); // Prevent navigation
                        createToast('Vui lòng đăng nhập để mua hàng.', 'info');
                        setTimeout(() => window.location.href = './html/dangnhap.html', 1000);
                        return;
                    }

                    e.preventDefault(); // Prevent navigation
                    const productCard = addButton.closest('a[data-id]');
                    if (productCard) {
                        const product = {
                            id: productCard.dataset.id,
                            name: productCard.querySelector('h4').textContent,
                            price: allProducts[productCard.dataset.id].price,
                            image: allProducts[productCard.dataset.id].image,
                        };

                        addToCart(product);
                        createToast(`Đã thêm "${product.name}"`, 'success');
                    }
                }
            });
        }
    };

    // Function to handle product detail page logic (chitiet.html)
    // Function to handle job application page logic (ungtuyen.html)
    // Function to handle product detail page logic (chitiet.html)
    const handleChitietPage = () => {
        const urlParams = new URLSearchParams(window.location.search);
        const productId = urlParams.get('id');
        const product = allProducts[productId];

        const container = document.getElementById('product-detail-container');
        const notFoundContainer = document.getElementById('product-not-found');
        const drinkOptionsContainer = document.getElementById('drink-options-container');
        const relatedProductsSection = document.getElementById('related-products-section');
        const relatedProductsGrid = document.getElementById('related-products-grid');

        if (!product || !container) {
            if (container) container.style.display = 'none';
            if (notFoundContainer) notFoundContainer.style.display = 'block';
            return;
        }

        // Populate product data
        document.title = `${product.name} - Cafe Night`;
        document.getElementById('breadcrumb-product-name').textContent = product.name;
        document.getElementById('product-image').style.backgroundImage = `url("${product.image}")`;
        document.getElementById('product-name').textContent = product.name;
        document.getElementById('product-rating').textContent = product.rating;
        document.getElementById('product-reviews').textContent = `(${product.reviews} đánh giá)`;
        document.getElementById('product-description').textContent = product.description;
        document.getElementById('product-price').textContent = product.price;

        // Handle drink options
        if (product.type === 'drink' && drinkOptionsContainer) {
            drinkOptionsContainer.style.display = 'block';

            // Populate Size options
            const sizeOptions = document.getElementById('size-options');
            const sizes = [{ label: 'Nhỏ (S)', value: 'S' }, { label: 'Vừa (M)', value: 'M', checked: true }, { label: 'Lớn (L)', value: 'L' }];
            sizeOptions.innerHTML = sizes.map(s => `
                <label class="cursor-pointer">
                    <input class="peer sr-only" name="size" type="radio" value="${s.value}" ${s.checked ? 'checked' : ''}>
                    <div class="px-6 py-2 rounded-lg bg-surface-dark border-2 border-border-dark text-text-secondary peer-checked:bg-primary/20 peer-checked:border-primary peer-checked:text-primary font-medium transition-all hover:border-primary/50">${s.label}</div>
                </label>
            `).join('');

            // Populate Sugar options
            const sugarOptions = document.getElementById('sugar-options');
            const sugarLevels = ['0%', '30%', '50%', '70%', '100%'];
            sugarOptions.innerHTML = sugarLevels.map(level => `
                <label class="cursor-pointer">
                    <input class="peer sr-only" name="sugar" type="radio" value="${level}" ${level === '70%' ? 'checked' : ''}>
                    <div class="w-12 h-10 flex items-center justify-center rounded-lg bg-surface-dark border-2 border-border-dark text-text-secondary peer-checked:bg-primary/20 peer-checked:border-primary peer-checked:text-primary font-medium transition-all text-sm">${level}</div>
                </label>
            `).join('');

            // Populate Ice options
            const iceOptions = document.getElementById('ice-options');
            const iceLevels = ['0%', '50%', '100%'];
            iceOptions.innerHTML = iceLevels.map(level => `
                 <label class="cursor-pointer">
                    <input class="peer sr-only" name="ice" type="radio" value="${level}" ${level === '100%' ? 'checked' : ''}>
                    <div class="w-12 h-10 flex items-center justify-center rounded-lg bg-surface-dark border-2 border-border-dark text-text-secondary peer-checked:bg-primary/20 peer-checked:border-primary peer-checked:text-primary font-medium transition-all text-sm">${level}</div>
                </label>
            `).join('');

            // Populate Topping options
            const toppingOptions = document.getElementById('topping-options');
            const toppings = [{ name: 'Thêm trân châu', price: '+5.000đ' }, { name: 'Lớp kem muối', price: '+7.000đ' }];
            toppingOptions.innerHTML = toppings.map(t => `
                <label class="flex items-center justify-between p-3 rounded-lg bg-surface-dark border-2 border-border-dark cursor-pointer hover:border-primary/50 transition-colors group has-[:checked]:border-primary/50 has-[:checked]:bg-primary/10">
                    <div class="flex items-center gap-3">
                        <input class="rounded border-text-secondary bg-transparent text-primary focus:ring-primary h-5 w-5" type="checkbox" name="topping" value="${t.name}">
                        <span class="text-text-secondary group-hover:text-white transition-colors">${t.name}</span>
                    </div>
                    <span class="text-primary font-medium">${t.price}</span>
                </label>
            `).join('');
        }

        // Handle Related Products
        if (relatedProductsSection && relatedProductsGrid) {
            const related = Object.values(allProducts).filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
            if (related.length > 0) {
                relatedProductsSection.style.display = 'block';
                relatedProductsGrid.innerHTML = related.map(p => `
                    <a href="./chitiet.html?id=${p.id}" class="bg-surface-dark rounded-xl overflow-hidden group hover:ring-2 hover:ring-primary/50 transition-all duration-300 flex flex-col">
                        <div class="aspect-square bg-cover bg-center" style='background-image: url("${p.image}");'></div>
                        <div class="p-4">
                            <h4 class="text-white font-semibold text-base mb-1 truncate">${p.name}</h4>
                            <span class="text-primary font-bold text-lg">${p.price}</span>
                        </div>
                    </a>
                `).join('');
            }
        }

        // Quantity controls
        const quantityInput = document.getElementById('quantity-input');
        const decreaseBtn = document.getElementById('decrease-quantity');
        const increaseBtn = document.getElementById('increase-quantity');

        decreaseBtn.addEventListener('click', () => {
            let currentValue = parseInt(quantityInput.value);
            if (currentValue > 1) {
                quantityInput.value = currentValue - 1;
            }
            decreaseBtn.disabled = (quantityInput.value <= 1);
        });

        increaseBtn.addEventListener('click', () => {
            quantityInput.value = parseInt(quantityInput.value) + 1;
            decreaseBtn.disabled = false;
        });

        quantityInput.addEventListener('input', () => {
            decreaseBtn.disabled = (parseInt(quantityInput.value) <= 1);
        });

        // Add to cart button
        const addToCartButton = document.getElementById('add-to-cart-button');
        addToCartButton.addEventListener('click', () => {
            // Check if user is logged in
            if (!localStorage.getItem('loggedInUser')) {
                createToast('Vui lòng đăng nhập để mua hàng.', 'info');
                setTimeout(() => window.location.href = './dangnhap.html', 1000); // Note: path is different here
                return;
            }

            const quantity = parseInt(quantityInput.value);
            const productToAdd = { id: product.id, name: product.name, price: product.price, image: product.image };
            addToCart(productToAdd, quantity);
            createToast(`Đã thêm ${quantity} "${product.name}"`, 'success');
        });
    };

    const handleThanhtoanPage = () => {
        const summaryItemsContainer = document.getElementById('checkout-summary-items');
        const subtotalEl = document.getElementById('subtotal-value');
        const shippingEl = document.getElementById('shipping-value');
        const discountEl = document.getElementById('discount-value');
        const totalEl = document.getElementById('total-value');
        const placeOrderBtn = document.getElementById('place-order-button');
        const addressBookBtn = document.getElementById('address-book-button');
        const addressModal = document.getElementById('address-book-modal');

        const parsePrice = (priceString) => parseInt(priceString.replace(/đ/g, '').replace(/\./g, ''));
        const formatPrice = (priceNumber) => priceNumber.toLocaleString('vi-VN') + 'đ';

        const renderCheckoutSummary = () => {
            const cart = getCart();
            if (cart.length === 0) {
                window.location.href = '../index.html';
                return;
            }

            summaryItemsContainer.innerHTML = '';
            let subtotal = 0;

            cart.forEach(item => {
                const itemPrice = parsePrice(item.price || '0') * item.quantity;
                subtotal += itemPrice;
                const itemHTML = `
                    <div class="flex items-start justify-between gap-4">
                        <div class="flex items-start gap-3">
                            <img src="${item.image}" alt="${item.name}" class="w-14 h-14 object-cover rounded-lg border border-border-dark">
                            <div>
                                <p class="text-white font-bold text-sm">${item.name}</p>
                                <p class="text-text-muted text-xs">Số lượng: ${item.quantity}</p>
                            </div>
                        </div>
                        <span class="text-white font-medium text-sm whitespace-nowrap">${formatPrice(itemPrice)}</span>
                    </div>
                `;
                summaryItemsContainer.insertAdjacentHTML('beforeend', itemHTML);
            });

            const shippingFee = subtotal > 0 ? 15000 : 0;
            const discount = 0; // Placeholder for discount logic
            const total = subtotal + shippingFee - discount;

            subtotalEl.textContent = formatPrice(subtotal);
            if (shippingEl) shippingEl.textContent = formatPrice(shippingFee);
            discountEl.textContent = `-${formatPrice(discount)}`;
            totalEl.textContent = formatPrice(total);
        };

        placeOrderBtn.addEventListener('click', () => {
            const name = document.getElementById('customer-name').value.trim();
            const phone = document.getElementById('customer-phone').value.trim();
            const address = document.getElementById('customer-address').value.trim();

            if (!name || !phone || !address) {
                createToast('Vui lòng điền đầy đủ thông tin giao hàng.', 'error');
                return;
            }

            const cart = getCart();
            const total = parsePrice(totalEl.textContent || '0');
            const orderId = `CN-${Date.now().toString().slice(-6)}`;

            // Get selected payment method
            const paymentMethodInput = document.querySelector('input[name="payment_method"]:checked');
            const paymentMethodValue = paymentMethodInput ? paymentMethodInput.value : 'cod';
            const paymentMethodTextMap = {
                'cod': 'Tiền mặt khi nhận hàng (COD)',
                'e-wallet': 'Ví điện tử',
                'card': 'Thẻ quốc tế'
            };

            const newOrder = {
                id: orderId,
                customerName: name,
                phone,
                address,
                items: cart,
                total: formatPrice(total),
                paymentMethod: paymentMethodTextMap[paymentMethodValue] || 'Chưa xác định',
                date: new Date().toISOString(),
                status: 'Đang xử lý'
            };

            // Save to order history
            const orderHistory = JSON.parse(localStorage.getItem('orderHistory') || '[]');
            orderHistory.unshift(newOrder); // Add to the beginning
            localStorage.setItem('orderHistory', JSON.stringify(orderHistory));

            // Clear shopping cart
            saveCart([]);

            // Store order details for confirmation page
            localStorage.setItem('lastOrder', JSON.stringify(newOrder));

            // Redirect to confirmation page
            window.location.href = './thongtin.html';
        });

        // --- Address Book Modal Logic ---
        const openAddressModal = () => {
            if (!addressModal) return;
            const addressModalContent = addressModal.querySelector('#address-modal-content');
            addressModal.classList.remove('hidden');
            setTimeout(() => {
                addressModalContent.classList.remove('scale-95', 'opacity-0');
            }, 10);
        };
        
        const closeAddressModal = () => {
            if (!addressModal) return;
            const addressModalContent = addressModal.querySelector('#address-modal-content');
            addressModalContent.classList.add('scale-95', 'opacity-0');
            setTimeout(() => {
                addressModal.classList.add('hidden');
            }, 300);
        };

        const renderAddressBook = () => {
            const addressContainer = document.getElementById('address-list-container');
            if (!addressContainer) return;
            
            const addresses = JSON.parse(localStorage.getItem('addressBook') || '[]');

            if (addresses.length === 0) {
                addressContainer.innerHTML = `
                    <div class="text-center py-8">
                        <p class="text-text-muted">Sổ địa chỉ của bạn trống.</p>
                        <a href="./canhan.html#address-content" class="text-primary text-sm font-medium hover:underline mt-2 inline-block">Thêm địa chỉ mới</a>
                    </div>
                `;
                return;
            }

            addressContainer.innerHTML = addresses.map((addr, index) => `
                <div class="border border-border-color p-4 rounded-xl hover:border-primary transition-colors cursor-pointer" data-index="${index}">
                    <p class="font-bold text-white">${addr.name} ${addr.isDefault ? '<span class="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded-full ml-2">Mặc định</span>' : ''}</p>
                    <p class="text-sm text-text-muted mt-1">${addr.address}</p>
                    <p class="text-sm text-text-muted mt-1">${addr.phone}</p>
                </div>
            `).join('');

            addressContainer.querySelectorAll('[data-index]').forEach(el => {
                el.addEventListener('click', () => {
                    const selectedAddress = addresses[parseInt(el.dataset.index)];
                    document.getElementById('customer-name').value = selectedAddress.name; // Error here, should be name
                    document.getElementById('customer-phone').value = selectedAddress.phone;
                    document.getElementById('customer-address').value = selectedAddress.address;
                    closeAddressModal();
                });
            });
        };

        if (addressBookBtn) {
            addressBookBtn.addEventListener('click', () => {
                renderAddressBook();
                openAddressModal();
            });
        }
        const addressModalCloseBtn = document.getElementById('address-modal-close-button');
        if (addressModalCloseBtn) addressModalCloseBtn.addEventListener('click', closeAddressModal);

        // --- Payment Method Logic ---
        const eWalletRadios = document.querySelectorAll('input[name="e-wallet-provider"]');
        const qrCodeContainer = document.getElementById('qr-code-container');

        eWalletRadios.forEach(radio => {
            radio.addEventListener('change', () => {
                if (radio.checked) {
                    const provider = radio.value;
                    qrCodeContainer.innerHTML = ''; // Clear previous QR

                    if (provider === 'momo') {
                        qrCodeContainer.innerHTML = `
                            <p class="text-sm text-text-muted mb-2">Quét mã MoMo để thanh toán</p>
                            <img src="https://i.imgur.com/g2y3v2G.png" alt="Mã QR MoMo" class="w-40 h-40 mx-auto rounded-lg border-4 border-white">
                        `;
                    } else if (provider === 'zalopay') {
                        qrCodeContainer.innerHTML = `
                            <p class="text-sm text-text-muted mb-2">Quét mã ZaloPay để thanh toán</p>
                            <img src="https://i.imgur.com/R9p2Z9L.png" alt="Mã QR ZaloPay" class="w-40 h-40 mx-auto rounded-lg border-4 border-white">
                        `;
                    }
                    qrCodeContainer.classList.remove('hidden');
                }
            });
        });

        if (summaryItemsContainer) {
            renderCheckoutSummary();
        }
    };

    // Function to handle order confirmation page logic (thongtin.html)
    const handleThongtinPage = () => {
        const lastOrder = JSON.parse(localStorage.getItem('lastOrder'));

        if (!lastOrder) {
            // If no order data is found, redirect to home
            window.location.href = '../index.html';
            return;
        }

        const formatPrice = (priceNumber) => (priceNumber || 0).toLocaleString('vi-VN') + 'đ';

        // Populate data
        document.getElementById('order-customer-name').textContent = lastOrder.customerName;
        document.getElementById('order-id').textContent = lastOrder.id;
        document.getElementById('order-status-text').textContent = lastOrder.status;

        // Shipping info
        document.getElementById('shipping-name').textContent = lastOrder.customerName;
        document.getElementById('shipping-phone').textContent = lastOrder.phone;
        document.getElementById('shipping-address').textContent = lastOrder.address;

        // Payment info (example logic)
        // This part can be more complex depending on actual payment gateway integration
        const paymentMethodEl = document.getElementById('payment-method-text');
        const paymentStatusEl = document.getElementById('payment-status-text');
        
        paymentMethodEl.textContent = lastOrder.paymentMethod;
        if (lastOrder.paymentMethod === 'Tiền mặt khi nhận hàng (COD)') {
            paymentStatusEl.textContent = 'Chưa thanh toán';
            paymentStatusEl.className = 'text-yellow-500 bg-yellow-500/10 px-2 py-1 rounded text-xs font-bold uppercase';
        } else {
            paymentStatusEl.textContent = 'Đã thanh toán';
            paymentStatusEl.className = 'text-green-500 bg-green-500/10 px-2 py-1 rounded text-xs font-bold uppercase';
        }

        // Order items
        const itemsListContainer = document.getElementById('order-items-list');
        itemsListContainer.innerHTML = '';
        let subtotal = 0;
        const parsePrice = (priceString) => parseInt((priceString || '0').replace(/đ/g, '').replace(/\./g, ''));

        lastOrder.items.forEach(item => {
            const itemPrice = parsePrice(item.price) * item.quantity;
            subtotal += itemPrice;
            const itemHTML = `
                <div class="bg-[#2e2318] p-4 rounded-xl border border-[#483623] flex items-center gap-4">
                    <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded-lg">
                    <div class="flex-1">
                        <p class="text-white font-bold">${item.name}</p>
                        <p class="text-[#c9ad92] text-sm">Số lượng: ${item.quantity}</p>
                    </div>
                    <span class="text-white font-bold text-lg">${formatPrice(itemPrice)}</span>
                </div>
            `;
            itemsListContainer.insertAdjacentHTML('beforeend', itemHTML);
        });

        // Summary
        const shippingFee = 15000; // Example fee
        const discount = 0; // Example discount
        document.getElementById('summary-subtotal').textContent = formatPrice(subtotal);
        document.getElementById('summary-shipping').textContent = formatPrice(shippingFee);
        document.getElementById('summary-discount').textContent = `-${formatPrice(discount)}`;
        document.getElementById('summary-total').textContent = lastOrder.total;

        // Optional: Clear the lastOrder from localStorage after displaying it
        // to prevent showing the same order again on refresh.
        // localStorage.removeItem('lastOrder');
    };

    // Function to handle cart page logic (giohang.html)
    const handleGiohangPage = () => {
        const cartContainer = document.getElementById('cart-items-container');
        const subtotalPriceEl = document.getElementById('subtotal-price');
        const totalPriceEl = document.getElementById('total-price');
        const shippingFeeEl = document.getElementById('shipping-fee');
        const cartItemCountEl = document.getElementById('cart-item-count');

        const parsePrice = (priceString) => {
            return parseInt((priceString || '0').replace(/đ/g, '').replace(/\./g, ''));
        };

        const formatPrice = (priceNumber) => {
            return (priceNumber || 0).toLocaleString('vi-VN') + 'đ';
        };

        const renderCart = () => {
            const cart = getCart();
            cartContainer.innerHTML = ''; // Clear current items

            if (cart.length === 0) {
                cartContainer.innerHTML = `
                    <div class="text-center py-16 bg-card-dark rounded-xl">
                        <span class="material-symbols-outlined text-6xl text-text-secondary/50" style="font-variation-settings: 'FILL' 0;">shopping_cart_off</span>
                        <p class="mt-4 text-xl font-bold text-white">Giỏ hàng của bạn đang trống</p>
                        <p class="text-text-secondary mt-2">Hãy thêm vài món ngon để thưởng thức nhé!</p>
                        <a href="../index.html" class="mt-6 inline-block bg-primary text-background-dark font-bold py-3 px-6 rounded-xl">
                            Khám phá thực đơn
                        </a>
                    </div>
                `;
            } else {
                cart.forEach((item, index) => {
                    const itemHTML = `
                        <div class="bg-card-dark rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 border border-border-dark" data-index="${index}">
                            <img src="${item.image}" alt="${item.name}" class="w-full sm:w-24 h-24 object-cover rounded-lg">
                            <div class="flex-1">
                                <h4 class="text-white font-bold text-lg">${item.name}</h4>
                                <p class="text-text-secondary text-sm">Giá: ${item.price}</p>
                            </div>
                            <div class="flex items-center gap-3">
                                <button data-action="decrease" class="size-8 rounded-lg bg-border-dark hover:bg-primary/80 transition-colors flex items-center justify-center">-</button>
                                <input type="number" value="${item.quantity}" min="1" class="w-12 h-10 text-center bg-transparent border-y border-border-dark text-white font-bold focus:outline-none">
                                <button data-action="increase" class="size-8 rounded-lg bg-border-dark hover:bg-primary/80 transition-colors flex items-center justify-center">+</button>
                            </div>
                            <p class="text-primary font-bold text-lg w-24 text-right">${formatPrice(parsePrice(item.price) * item.quantity)}</p>
                            <button data-action="remove" class="text-text-secondary hover:text-red-500 transition-colors p-2 rounded-full">
                                <span class="material-symbols-outlined">delete</span>
                            </button>
                        </div>
                    `;
                    cartContainer.insertAdjacentHTML('beforeend', itemHTML);
                });
            }

            updateTotals();
            updateCartCount();
        };

        const updateTotals = () => {
            const cart = getCart();
            const subtotal = cart.reduce((sum, item) => sum + (parsePrice(item.price) * item.quantity), 0);
            const shippingFee = subtotal > 0 ? 15000 : 0; // Example shipping fee

            if (subtotalPriceEl) subtotalPriceEl.textContent = formatPrice(subtotal);
            if (shippingFeeEl) shippingFeeEl.textContent = formatPrice(shippingFee);
            if (totalPriceEl) totalPriceEl.textContent = formatPrice(subtotal + shippingFee);
            if (cartItemCountEl) cartItemCountEl.textContent = `(${cart.length} món)`;
        };

        cartContainer.addEventListener('click', (e) => {
            const target = e.target;
            const itemElement = target.closest('[data-index]');
            if (!itemElement) return;

            const index = parseInt(itemElement.dataset.index);
            let cart = getCart();
            const action = target.closest('button')?.dataset.action;

            if (action === 'increase') {
                cart[index].quantity++;
            } else if (action === 'decrease') {
                if (cart[index].quantity > 1) {
                    cart[index].quantity--;
                } else {
                    cart.splice(index, 1); // Remove if quantity is 1 and decreased
                }
            } else if (action === 'remove') {
                cart.splice(index, 1);
            }

            saveCart(cart);
            renderCart();
        });

        renderCart(); // Initial render
    };

    // Function to handle order tracking page logic (theodoi.html)
    const handleTheodoiPage = () => {
        const formatPrice = (priceNumber) => priceNumber.toLocaleString('vi-VN') + 'đ';
        const parsePrice = (priceString) => parseInt((priceString || '0').replace(/đ/g, '').replace(/\./g, ''));
        const formatTime = (date) => `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
        const dashboardContainer = document.querySelector('.grid.grid-cols-1.lg\\:grid-cols-12');

        // --- Populate Data ---
        const displayOrderDetails = (order) => {
            if (!order || !dashboardContainer) return;

            dashboardContainer.classList.remove('hidden');

            // Status Card
            const statusTextEl = dashboardContainer.querySelector('h3.text-2xl.font-bold');
            if (statusTextEl) {
                statusTextEl.textContent = order.status || "Đang xử lý";
            }

        // ETA Card
        const etaEl = document.querySelector('p.text-3xl.font-bold.text-primary.tracking-tight');
        const distanceEl = document.querySelector('p.text-sm.text-gray-500.dark\\:text-text-secondary');
        if (etaEl) {
            const orderTime = new Date(order.date);
            const etaTime = new Date(orderTime.getTime() + 20 * 60000); // Add 20 minutes for ETA
            etaEl.textContent = `${formatTime(etaTime)}`;
        }
        if (distanceEl) {
            // This is a simulated distance. A real app would use a mapping API.
            // We generate a random distance between 1.5 and 8.0 km.
            const randomDistance = (Math.random() * (8.0 - 1.5) + 1.5).toFixed(1);
            distanceEl.innerHTML = `<span class="material-symbols-outlined text-sm mr-1">social_distance</span> Khoảng cách: <strong>${randomDistance} km</strong>`;
        }

        // Progress Bar
        const progressBar = document.querySelector('.h-1\\.5.w-full .bg-primary');
        const progressText = document.querySelector('.text-sm.font-bold.text-primary');
        if (progressBar && progressText) {
            let progress = 10; // Default for "Đã đặt"
            if (order.status === 'Đang chuẩn bị') progress = 40;
            if (order.status === 'Đang giao hàng') progress = 75;
            if (order.status === 'Hoàn tất') progress = 100;
            progressBar.style.width = `${progress}%`;
            progressText.textContent = `${progress}%`;
        }

            // Status Card
            const statusCardTextEl = document.querySelector('.bg-primary\\/10 h3');
            if (statusCardTextEl) {
                statusCardTextEl.textContent = order.status;
            }

        // Timeline
        const timelineContainer = document.querySelector('.grid.grid-cols-\\[40px_1fr\\]');
        if (timelineContainer) {
            const orderTime = new Date(order.date);
            const preparingTime = new Date(orderTime.getTime() + 5 * 60000); // +5 mins
            const deliveringTime = new Date(orderTime.getTime() + 12 * 60000); // +12 mins
            const deliveredTime = new Date(orderTime.getTime() + 20 * 60000); // +20 mins

            // Update the first step to "Done"
            const step1 = timelineContainer.children[0].nextElementSibling;
            step1.querySelector('h4').textContent = 'Đơn hàng đã đặt';
            step1.querySelector('p').textContent = `${formatTime(orderTime)} - Chúng tôi đã nhận được đơn hàng của bạn.`;

            // Update the second step to "Active"
            const step2IconContainer = timelineContainer.children[2];
            const step2 = timelineContainer.children[3];
            step2IconContainer.querySelector('div').classList.add('bg-primary', 'text-white', 'shadow-[0_0_15px_rgba(238,140,43,0.5)]');
            step2IconContainer.querySelector('span').textContent = 'soup_kitchen';
            step2.querySelector('h4').classList.add('text-primary');
            step2.querySelector('h4').textContent = 'Đang chuẩn bị';
            step2.querySelector('p').textContent = `Dự kiến ${formatTime(preparingTime)} - Barista bắt đầu pha chế.`;

            // Ensure the rest are pending
            const step3 = timelineContainer.children[5];
            step3.querySelector('h4').textContent = 'Đang giao hàng';
            step3.querySelector('p').textContent = `Dự kiến ${formatTime(deliveringTime)}`;

            // Update the final step with ETA
            const step4 = timelineContainer.children[7];
            step4.querySelector('p').textContent = `Dự kiến ${formatTime(deliveredTime)}`;
        }

        // Driver Info
        // These would come from a real-time API, here we use placeholders
        const driverNameEl = document.querySelector('h4.font-bold.dark\\:text-white');
        if (driverNameEl) driverNameEl.textContent = 'Nguyễn Văn A'; // Placeholder

        // Order Receipt
        const receiptContainer = document.getElementById('receipt-items-container');
        // Clear existing placeholder items before rendering
        if (receiptContainer) receiptContainer.innerHTML = '';

        let subtotal = 0;
        order.items.forEach(item => {
            const itemTotal = parsePrice(item.price || '0') * item.quantity;
            subtotal += itemTotal;
            const itemHTML = `
                <div class="flex justify-between items-start gap-4">
                    <div class="flex items-center gap-3">
                        <img src="${item.image}" alt="${item.name}" class="size-12 rounded-lg object-cover bg-border-dark">
                        <div>
                            <h4 class="font-bold dark:text-white text-sm">${item.name}</h4>
                            <p class="text-xs text-gray-500 dark:text-text-secondary">Số lượng: ${item.quantity}</p>
                        </div>
                    </div>
                    <span class="font-bold dark:text-white text-sm">${formatPrice(itemTotal)}</span>
                </div>
            `;
            if (receiptContainer) {
                receiptContainer.insertAdjacentHTML('beforeend', itemHTML);
            }
        });

        // Update totals in receipt
        const summaryContainer = document.querySelector('.lg\\:col-span-7 .mt-6.pt-4.border-t');
        if (summaryContainer) {
            const shippingFee = order.shippingFee || 15000; // Use from order or fallback
            const discount = order.discount || 0;

            const subtotalEl = summaryContainer.querySelector('span.dark\\:text-white.font-medium');
            const shippingEl = summaryContainer.querySelectorAll('span.dark\\:text-white.font-medium')[1];
            const discountRowEl = document.getElementById('receipt-discount-row');

            if (discount > 0 && discountRowEl) {
                discountRowEl.style.display = 'flex';
                const discountValueEl = discountRowEl.querySelector('span.text-green-500');
                if (discountValueEl) discountValueEl.textContent = `-${formatPrice(discount)}`;
            }

            const totalEl = summaryContainer.querySelector('span.font-bold.text-primary.text-xl');

            if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
            if (shippingEl) shippingEl.textContent = formatPrice(shippingFee);
            if (totalEl) totalEl.textContent = order.total;
        }

        // Update order code in receipt
        const orderCodeEl = document.querySelector('p.text-sm.text-gray-500.dark\\:text-text-secondary');
        if (orderCodeEl) {
            orderCodeEl.textContent = `Mã đơn: ${order.id}`;
        }
        };

        const searchInput = document.querySelector('input[placeholder="VD: CN-2023-8899"]');
        const trackButton = document.querySelector('button[type="button"]'); // This is too generic

        const handleSearch = () => {
            const orderIdToFind = searchInput.value.trim();
            if (!orderIdToFind) {
                createToast('Vui lòng nhập mã đơn hàng.', 'error');
                return;
            }

            const orderHistory = JSON.parse(localStorage.getItem('orderHistory') || '[]');
            const foundOrder = orderHistory.find(order => order.id.toLowerCase() === orderIdToFind.toLowerCase());

            if (foundOrder) {
                displayOrderDetails(foundOrder);
            } else {
                createToast(`Không tìm thấy đơn hàng với mã "${orderIdToFind}".`, 'error');
                if (dashboardContainer) dashboardContainer.classList.add('hidden');
            }
        };

        const searchForm = searchInput ? searchInput.closest('form') : null;
        if (searchForm && searchInput) {
            searchForm.addEventListener('submit', (e) => { e.preventDefault(); handleSearch(); });
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault(); // Prevent form submission
                    handleSearch();
                }
            });
        }
        // More specific button selector
        const specificTrackButton = document.querySelector('button.absolute.right-1');
        if (specificTrackButton) {
            specificTrackButton.addEventListener('click', handleSearch);
        }

        // Initially hide the dashboard until a search is performed
        if (dashboardContainer) dashboardContainer.classList.add('hidden');

        // Automatically search if an order ID is in localStorage
        const lastOrderId = localStorage.getItem('currentOrderId');
        if (lastOrderId && searchInput) {
            searchInput.value = lastOrderId;
            handleSearch();
            // Optional: remove the ID so it doesn't auto-search every time the page is visited
            // localStorage.removeItem('currentOrderId');
        }
    };

    // Function to handle job application page logic (ungtuyen.html)
    const handleUngTuyenPage = () => {
        const jobTitleDescription = document.getElementById('job-title-description');
        if (!jobTitleDescription) return; // Exit if not on the right page

        const jobDetails = {
            barista: {
                title: 'Barista Chuyên Nghiệp',
            },
            waiter: {
                title: 'Nhân viên Phục vụ',
            },
            manager: {
                title: 'Quản lý Cửa hàng',
            }
        };

        const urlParams = new URLSearchParams(window.location.search);
        const jobType = urlParams.get('job');

        if (jobType && jobDetails[jobType]) {
            const job = jobDetails[jobType];
            jobTitleDescription.innerHTML = `Vị trí: <span class="text-white font-medium">${job.title}</span> — Hãy điền thông tin bên dưới để ứng tuyển.`;
        } else {
            // Default text if no job is selected or job is invalid
            jobTitleDescription.innerHTML = `Vị trí: <span class="text-white font-medium">Vị trí bạn chọn</span> — Hãy điền thông tin bên dưới để ứng tuyển.`;
        }
    };

    // --- Router: Determine which page is active and run scripts ---
    const currentPage = window.location.pathname.split('/').pop();

    // Run on all pages
    checkLoginStatus();
    updateCartCount(); // Update cart count on every page load

    // Run on specific pages
    if (currentPage === 'index.html' || currentPage === '') {
        handleIndexPage();
    } else if (currentPage === 'chitiet.html') {
        handleChitietPage();
    } else if (currentPage === 'thongtin.html') {
        handleThongtinPage();
    } else if (currentPage === 'theodoi.html') {
        handleTheodoiPage();
    } else if (currentPage === 'giohang.html') {
        handleGiohangPage();
    } else if (currentPage === 'ungtuyen.html') {
        handleUngTuyenPage();
    }
    // You can add more 'else if' conditions here for other pages
    // else if (currentPage === 'canhan.html') {
    //     handleCanhanPage(); // Example for another page
    // }
    document.addEventListener('DOMContentLoaded', function() {
        // Logic for place order button can be page-specific
    });
});