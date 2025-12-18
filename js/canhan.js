document.addEventListener('DOMContentLoaded', function () {
    // --- Elements ---
    const profileForm = document.getElementById('profile-form');
    const fullNameInput = document.getElementById('full-name-input');
    const sidebarUserName = document.getElementById('sidebar-user-name');

    const avatarPicker = document.getElementById('avatar-picker');
    const avatarUpload = document.getElementById('avatar-upload');
    const avatarPreview = document.getElementById('avatar-preview');
    const avatarPlaceholderIcon = document.getElementById('avatar-placeholder-icon');
    const navAvatar = document.getElementById('nav-avatar');
    const sidebarAvatar = document.getElementById('sidebar-avatar');

    const sidebarLinks = document.querySelectorAll('aside nav a');
    const contentSections = document.querySelectorAll('main section > div[id]');
    
    const orderHistoryContainer = document.getElementById('order-history-container');
    const orderDetailModal = document.getElementById('order-detail-modal');
    const modalCloseButton = document.getElementById('modal-close-button');
    const modalOrderId = document.getElementById('modal-order-id');
    const modalOrderItems = document.getElementById('modal-order-items');
    const modalTotal = document.getElementById('modal-total');

    const addNewAddressBtn = document.getElementById('add-new-address-btn');
    const addAddressModal = document.getElementById('add-address-modal');
    const addAddressCloseBtn = document.getElementById('add-address-modal-close-button');
    const addAddressCancelBtn = document.getElementById('add-address-cancel-btn');
    const addAddressForm = document.getElementById('add-address-form');
    const addressListContainer = document.getElementById('address-list-container');
    const clearHistoryBtn = document.getElementById('clear-history-btn');
    const logoutButton = document.getElementById('logout-button');
    const passwordForm = document.getElementById('password-form');

    // Membership Elements
    const membershipModal = document.getElementById('membership-modal');
    const membershipModalClose = document.getElementById('membership-modal-close');
    const membershipCancelBtn = document.getElementById('membership-cancel-btn');
    const membershipConfirmBtn = document.getElementById('membership-confirm-btn'); // Re-add this

    // --- Toast Notification Logic ---
    function showToast(message, isSuccess = true) {
        const toastContainer = document.body.querySelector('#toast-container') || document.createElement('div');
        if (!toastContainer.id) {
            toastContainer.id = 'toast-container';
            toastContainer.className = 'fixed bottom-5 right-5 z-[100] flex flex-col gap-2';
            document.body.appendChild(toastContainer);
        }

        const toastId = 'toast-' + Date.now();
        const icon = isSuccess ? 'check_circle' : 'error';
        const toastClass = isSuccess ? 'bg-green-600/90' : 'bg-red-600/90';

        const toastHTML = `
            <div id="${toastId}" class="flex items-center gap-3 ${toastClass} text-white text-sm font-medium px-4 py-3 rounded-lg shadow-lg backdrop-blur-sm animate-fade-in-up">
                <span class="material-symbols-outlined">${icon}</span>
                <span>${message}</span>
            </div>
        `;
        toastContainer.insertAdjacentHTML('beforeend', toastHTML);

        setTimeout(() => {
            const toastElement = document.getElementById(toastId);
            if (toastElement) {
                toastElement.classList.add('animate-fade-out');
                setTimeout(() => toastElement.remove(), 500);
            }
        }, 3000);
    }

    // --- Global User Data Sync Logic ---
    function updateGlobalUserDisplay() {
        const avatarSrc = localStorage.getItem('userAvatar');
        const userName = localStorage.getItem('userName') || 'Họ và Tên';
        const userEmail = localStorage.getItem('userEmail') || 'email@example.com';

        if (sidebarUserName) sidebarUserName.textContent = userName;
        if (fullNameInput) fullNameInput.value = userName;
        const emailInput = document.getElementById('email-input');
        if (emailInput) emailInput.value = userEmail;

        const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
        if (loggedInUser) {
            const dobInput = document.getElementById('dob-input');
            if (dobInput && loggedInUser.dob) {
                dobInput.value = loggedInUser.dob;
            }
            // Load and display membership tier
            const membershipBadge = document.getElementById('membership-badge');
            if (membershipBadge && loggedInUser.membershipTier) {
                document.getElementById('membership-tier').textContent = loggedInUser.membershipTier;
                membershipBadge.classList.remove('hidden');
                membershipBadge.classList.add('flex');
            }
            if (loggedInUser.gender) {
                const genderInput = document.querySelector(`input[name="gender"][value="${loggedInUser.gender}"]`);
                if (genderInput) genderInput.checked = true;
            }
        }

        [avatarPreview, navAvatar, sidebarAvatar].forEach(imgElement => {
            if (imgElement) {
                if (avatarSrc) {
                    if (imgElement.tagName === 'IMG') {
                        imgElement.src = avatarSrc;
                        imgElement.classList.remove('hidden');
                        if (imgElement.id === 'avatar-preview' && avatarPlaceholderIcon) {
                            avatarPlaceholderIcon.classList.add('hidden');
                        }
                    } else {
                        imgElement.style.backgroundImage = `url(${avatarSrc})`;
                        imgElement.style.backgroundSize = 'cover';
                        imgElement.innerHTML = '';
                        const mainNavAvatarButton = document.querySelector('#personal-account-link button');
                        if(mainNavAvatarButton) {
                            mainNavAvatarButton.innerHTML = `<img src="${avatarSrc}" alt="User Avatar" class="w-full h-full object-cover rounded-xl">`;
                        }
                    }
                } else {
                    if (imgElement.id === 'avatar-preview' && avatarPlaceholderIcon) {
                        imgElement.classList.add('hidden');
                        avatarPlaceholderIcon.classList.remove('hidden');
                    }
                }
            }
        });
    }

    // --- Tab Navigation Logic ---
    function updateActiveContent(hash) {
        const targetHash = hash || '#profile-content';

        sidebarLinks.forEach(link => {
            const linkHash = link.getAttribute('href');
            if (linkHash === targetHash) {
                link.classList.add('bg-primary', 'text-[#221a11]', 'font-bold', 'shadow-lg', 'shadow-primary/20');
                link.classList.remove('hover:bg-[#483623]', 'text-text-secondary', 'hover:text-white');
                if (link.querySelector('.material-symbols-outlined')) {
                    link.querySelector('.material-symbols-outlined').classList.add('fill');
                }
            } else {
                link.classList.remove('bg-primary', 'text-[#221a11]', 'font-bold', 'shadow-lg', 'shadow-primary/20');
                link.classList.add('hover:bg-[#483623]', 'text-text-secondary', 'hover:text-white');
                if (link.querySelector('.material-symbols-outlined')) {
                    link.querySelector('.material-symbols-outlined').classList.remove('fill');
                }
            }
        });

        contentSections.forEach(section => {
            if (`#${section.id}` === targetHash) {
                section.classList.remove('hidden');
            } else {
                section.classList.add('hidden');
            }
        });
    }

    sidebarLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
            link.addEventListener('click', function (e) {
                e.preventDefault();
                window.location.hash = href;
            });
        }
    });

    window.addEventListener('hashchange', () => updateActiveContent(window.location.hash));
    updateActiveContent(window.location.hash);

    // --- Avatar Update Logic ---
    if (avatarPicker) {
        avatarPicker.addEventListener('click', () => avatarUpload.click());
    }

    if (avatarUpload) {
        avatarUpload.addEventListener('change', (event) => {
            const file = event.target.files[0];
            if (file) {
                if (file.size > 1 * 1024 * 1024) {
                    showToast('Kích thước ảnh không được vượt quá 1MB.', false);
                    return;
                }
                const reader = new FileReader();
                reader.onload = (e) => {
                    const avatarBase64 = e.target.result;
                    const currentUserEmail = localStorage.getItem('userEmail');
                    let users = JSON.parse(localStorage.getItem('users')) || [];
                    const userIndex = users.findIndex(user => user.email === currentUserEmail);

                    if (userIndex !== -1) {
                        users[userIndex].avatar = avatarBase64;
                        localStorage.setItem('users', JSON.stringify(users));
                        localStorage.setItem('loggedInUser', JSON.stringify(users[userIndex]));
                    }

                    localStorage.setItem('userAvatar', avatarBase64);
                    updateGlobalUserDisplay();
                    showToast('Cập nhật ảnh đại diện thành công!');
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // --- Profile Form Save Logic ---
    if (profileForm) {
        profileForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const newName = fullNameInput.value.trim();
            if (newName) {
                const dob = document.getElementById('dob-input').value;
                const genderRadio = document.querySelector('input[name="gender"]:checked');
                const gender = genderRadio ? genderRadio.value : null;

                const currentUserEmail = localStorage.getItem('userEmail');
                let users = JSON.parse(localStorage.getItem('users')) || [];
                const userIndex = users.findIndex(user => user.email === currentUserEmail);

                if (userIndex !== -1) {
                    users[userIndex].name = newName;
                    users[userIndex].dob = dob;
                    users[userIndex].gender = gender;
                    // Membership tier is handled separately
                    localStorage.setItem('users', JSON.stringify(users));
                    localStorage.setItem('loggedInUser', JSON.stringify(users[userIndex]));
                }

                localStorage.setItem('userName', newName);
                updateGlobalUserDisplay();
                showToast('Thông tin cá nhân đã được lưu.');
            } else {
                showToast('Họ và tên không được để trống.', false);
            }
        });
    }

    // --- Modal Logic ---
    function openModal(modal) {
        if (!modal) return;
        modal.classList.remove('hidden');
        setTimeout(() => {
            const content = modal.querySelector('[id$="-content"]');
            if (content) {
                content.classList.remove('scale-95', 'opacity-0');
                content.classList.add('scale-100', 'opacity-100');
            }
        }, 10);
    }

    function closeModal(modal) {
        if (!modal) return;
        const content = modal.querySelector('[id$="-content"]');
        if (content) {
            content.classList.remove('scale-100', 'opacity-100');
            content.classList.add('scale-95', 'opacity-0');
        }
        setTimeout(() => modal.classList.add('hidden'), 300);
    }

    // Order Detail Modal Click Handler
    if (orderHistoryContainer) {
        orderHistoryContainer.addEventListener('click', (e) => {
            const viewButton = e.target.closest('button[data-action="view-detail"]');
            if (viewButton) {
                const orderCard = viewButton.closest('.bg-\\[\\#2c2219\\]');
                if (orderCard) {
                    const orderIdElement = orderCard.querySelector('span.text-primary');
                    if (!orderIdElement) return;
                    const orderId = orderIdElement.textContent;

                    const currentUserEmail = localStorage.getItem('userEmail');
                    const allOrders = JSON.parse(localStorage.getItem('allOrderHistory')) || {};
                    const userOrderHistory = allOrders[currentUserEmail] || [];
                    const order = userOrderHistory.find(o => o.id === orderId);

                    if (order) {
                        if(modalOrderId) modalOrderId.textContent = order.id;
                        if(modalTotal) modalTotal.textContent = order.total;
                        
                        document.getElementById('modal-customer-name').textContent = order.customerName || 'Không có';
                        document.getElementById('modal-customer-phone').textContent = order.phone || 'Không có';
                        document.getElementById('modal-customer-address').textContent = order.address || 'Không có';
                        document.getElementById('modal-order-date').textContent = new Date(order.date).toLocaleString('vi-VN');
                        document.getElementById('modal-payment-method').textContent = order.paymentMethod || 'Không có';
                        
                        document.getElementById('modal-subtotal').textContent = order.subtotal || '0đ';
                        document.getElementById('modal-shipping').textContent = order.shipping || '0đ';
                        document.getElementById('modal-discount').textContent = order.discount || '-0đ';

                        if (modalOrderItems && order.items) {
                            modalOrderItems.innerHTML = order.items.map(item => {
                                const itemPrice = parseInt((item.price || '0').replace(/\D/g, ''));
                                const totalItemPrice = (itemPrice * item.quantity).toLocaleString('vi-VN') + 'đ';
                                return `
                                    <div class="flex items-center gap-4">
                                        <img src="${item.image}" alt="${item.name}" class="w-12 h-12 object-cover rounded-lg border border-[#483623]">
                                        <div class="flex-grow">
                                            <p class="text-white font-medium">${item.quantity}x ${item.name}</p>
                                        </div>
                                        <p class="text-text-secondary font-medium">${totalItemPrice}</p>
                                    </div>
                                `;
                            }).join('');
                        }
                        openModal(orderDetailModal);
                    }
                }
            }
        });
    }

    if (modalCloseButton) {
        modalCloseButton.addEventListener('click', () => closeModal(orderDetailModal));
    }

     // --- Membership Modal Logic ---
     if (membershipConfirmBtn) {
         membershipConfirmBtn.addEventListener('click', () => {
             const currentUserEmail = localStorage.getItem('userEmail');
             let users = JSON.parse(localStorage.getItem('users')) || [];
             const userIndex = users.findIndex(user => user.email === currentUserEmail);
 
             if (userIndex !== -1) {
                 users[userIndex].membershipTier = 'Thành viên Đồng'; // Set to "Đồng"
                 localStorage.setItem('users', JSON.stringify(users));
                 localStorage.setItem('loggedInUser', JSON.stringify(users[userIndex]));
                 
                 updateGlobalUserDisplay();
                 closeModal(membershipModal);
                 showToast('Đăng ký thành viên thành công!', true);
             }
         });
     }
     if (membershipModalClose) membershipModalClose.addEventListener('click', () => closeModal(membershipModal));
     if (membershipCancelBtn) membershipCancelBtn.addEventListener('click', () => closeModal(membershipModal));
 
     // Check URL params to open membership modal
     const urlParams = new URLSearchParams(window.location.search);
     if (urlParams.get('action') === 'register-membership') {
         const currentUserEmail = localStorage.getItem('userEmail');
         const membershipEmailInput = document.getElementById('membership-email');
         if (membershipEmailInput && currentUserEmail) {
             membershipEmailInput.value = currentUserEmail;
         }
         openModal(membershipModal);
         // Clean up the URL
         history.replaceState(null, '', window.location.pathname + window.location.hash);
     }

 // --- Clear Order History ---
 if (clearHistoryBtn) {
     clearHistoryBtn.addEventListener('click', () => {
         if (confirm('Bạn có chắc chắn muốn xóa toàn bộ lịch sử đơn hàng không?')) {
             const currentUserEmail = localStorage.getItem('userEmail');
             if (currentUserEmail) {
                 const allOrders = JSON.parse(localStorage.getItem('allOrderHistory')) || {};
                 delete allOrders[currentUserEmail];
                 localStorage.setItem('allOrderHistory', JSON.stringify(allOrders));
             }
             renderOrders();
             showToast('Đã xóa lịch sử đơn hàng.');
         }
     });
 }

    // --- Clear Order History ---
    if (clearHistoryBtn) {
        clearHistoryBtn.addEventListener('click', () => {
            if (confirm('Bạn có chắc chắn muốn xóa toàn bộ lịch sử đơn hàng không?')) {
                const currentUserEmail = localStorage.getItem('userEmail');
                if (currentUserEmail) {
                    const allOrders = JSON.parse(localStorage.getItem('allOrderHistory')) || {};
                    delete allOrders[currentUserEmail];
                    localStorage.setItem('allOrderHistory', JSON.stringify(allOrders));
                }
                renderOrders();
                showToast('Đã xóa lịch sử đơn hàng.');
            }
        });
    }

    // --- Address Book Logic ---
    function renderAddressBook() {
        if (!addressListContainer) return;
        const addresses = JSON.parse(localStorage.getItem('addressBook')) || [];
        
        if (addresses.length === 0) {
            addressListContainer.innerHTML = '<p class="text-text-secondary text-center col-span-full py-8">Sổ địa chỉ của bạn đang trống.</p>';
            return;
        }

        addressListContainer.innerHTML = addresses.map((addr, index) => `
            <div class="bg-[#2c2219] border ${addr.isDefault ? 'border-primary/50' : 'border-[#483623]'} rounded-2xl p-5 relative group">
                ${addr.isDefault ? '<span class="absolute top-4 right-4 bg-primary text-[#221a11] text-[10px] font-bold px-2 py-1 rounded">Mặc định</span>' : ''}
                <div class="flex items-start gap-3 mb-3">
                    <span class="material-symbols-outlined text-primary mt-0.5">home</span>
                    <div>
                        <p class="font-bold text-white">${addr.name}</p>
                        <p class="text-sm text-text-secondary mt-1 line-clamp-2">${addr.address}</p>
                        <p class="text-sm text-text-secondary mt-1">${addr.phone}</p>
                    </div>
                </div>
                <div class="flex gap-4 pl-9 mt-4">
                    <button data-action="delete-address" data-index="${index}" class="text-xs text-text-secondary hover:text-red-400 font-medium">Xóa</button>
                    ${!addr.isDefault ? `<button data-action="set-default-address" data-index="${index}" class="text-xs text-primary hover:text-primary/80 font-medium ml-auto">Đặt làm mặc định</button>` : ''}
                </div>
            </div>
        `).join('');
    }

    if (addAddressForm) {
        addAddressForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(addAddressForm);
            const newAddress = {
                name: formData.get('name'),
                phone: formData.get('phone'),
                address: formData.get('address'),
                isDefault: formData.get('isDefault') === 'on'
            };

            let addresses = JSON.parse(localStorage.getItem('addressBook')) || [];
            if (newAddress.isDefault) {
                addresses.forEach(addr => addr.isDefault = false);
            }
            addresses.unshift(newAddress);
            localStorage.setItem('addressBook', JSON.stringify(addresses));
            
            renderAddressBook();
            closeModal(addAddressModal);
            addAddressForm.reset();
            showToast('Đã thêm địa chỉ mới thành công!');
        });
    }

    if (addressListContainer) {
        addressListContainer.addEventListener('click', (e) => {
            const action = e.target.dataset.action;
            const index = e.target.dataset.index;
            if (!action || index === undefined) return;

            let addresses = JSON.parse(localStorage.getItem('addressBook')) || [];
            if (action === 'delete-address') {
                if (confirm('Bạn có chắc chắn muốn xóa địa chỉ này?')) {
                    addresses.splice(index, 1);
                    localStorage.setItem('addressBook', JSON.stringify(addresses));
                    renderAddressBook();
                    showToast('Đã xóa địa chỉ.');
                }
            } else if (action === 'set-default-address') {
                addresses.forEach(addr => addr.isDefault = false);
                addresses[index].isDefault = true;
                localStorage.setItem('addressBook', JSON.stringify(addresses));
                renderAddressBook();
                showToast('Đã đặt làm địa chỉ mặc định.');
            }
        });
    }

    if (addNewAddressBtn) addNewAddressBtn.addEventListener('click', () => openModal(addAddressModal));
    if (addAddressCloseBtn) addAddressCloseBtn.addEventListener('click', () => closeModal(addAddressModal));
    if (addAddressCancelBtn) addAddressCancelBtn.addEventListener('click', () => closeModal(addAddressModal));

    [orderDetailModal, addAddressModal].forEach(modal => {
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) closeModal(modal);
            });
        }
    });

    // --- Order History Rendering ---
    function renderOrders() {
        if (!orderHistoryContainer) return;

        const currentUserEmail = localStorage.getItem('userEmail');
        if (!currentUserEmail) {
            orderHistoryContainer.innerHTML = `<p class="text-text-secondary text-center py-8">Vui lòng đăng nhập để xem lịch sử.</p>`;
            return;
        }
        const allOrders = JSON.parse(localStorage.getItem('allOrderHistory')) || {};
        const orderHistory = allOrders[currentUserEmail] || [];

        if (orderHistory.length === 0) {
            orderHistoryContainer.innerHTML = `<p class="text-text-secondary text-center py-8">Bạn chưa có đơn hàng nào.</p>`;
            return;
        }

        const statusClasses = {
            delivered: 'bg-green-500/10 text-green-400 border-green-500/20',
            cancelled: 'bg-red-500/10 text-red-400 border-red-500/20',
            processing: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
        };

        orderHistoryContainer.innerHTML = orderHistory.map(order => {
            let displayDate = order.date;
            if (order.date && order.date.includes('T')) {
                displayDate = new Date(order.date).toLocaleDateString('vi-VN');
            }
            return `
            <div class="bg-[#2c2219] border border-[#483623] rounded-2xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div class="flex flex-col gap-1">
                    <p class="text-white font-bold">Mã đơn: <span class="text-primary">${order.id}</span></p>
                    <p class="text-text-secondary text-sm">Ngày đặt: ${displayDate} | Tổng tiền: <span class="text-white font-bold">${order.total}</span></p>
                </div>
                <div class="flex items-center gap-4">
                    <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold border ${statusClasses[order.status] || 'border-gray-500/20 text-gray-400'}">${order.statusText || order.status}</span>
                    <button data-action="view-detail" class="text-primary hover:text-white text-sm font-bold">Xem chi tiết</button>
                </div>
            </div>
            `;
        }).join('');
    }

    // --- Logout Logic ---
    if (logoutButton) {
        logoutButton.addEventListener('click', () => {
            if (confirm('Bạn có chắc chắn muốn đăng xuất?')) {
                localStorage.removeItem('loggedInUser');
                localStorage.removeItem('userName');
                localStorage.removeItem('userAvatar');
                localStorage.removeItem('userEmail');
                showToast('Đăng xuất thành công. Hẹn gặp lại!', true);
                setTimeout(() => { window.location.href = '../index.html'; }, 1500);
            }
        });
    }

    // --- Change Password Logic ---
    if (passwordForm) {
        passwordForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const oldPassword = document.getElementById('old-password').value;
            const newPassword = document.getElementById('new-password').value;
            const confirmNewPassword = document.getElementById('confirm-new-password').value;

            if (newPassword !== confirmNewPassword) {
                showToast('Mật khẩu mới không khớp.', false);
                return;
            }
            if (newPassword.length < 6) {
                showToast('Mật khẩu mới phải có ít nhất 6 ký tự.', false);
                return;
            }

            const currentUserEmail = localStorage.getItem('userEmail');
            let users = JSON.parse(localStorage.getItem('users')) || [];
            const userIndex = users.findIndex(user => user.email === currentUserEmail);

            if (userIndex === -1 || users[userIndex].password !== oldPassword) {
                showToast('Mật khẩu cũ không chính xác.', false);
                return;
            }

            users[userIndex].password = newPassword;
            localStorage.setItem('users', JSON.stringify(users));
            passwordForm.reset();
            showToast('Đổi mật khẩu thành công!', true);
        });
    }

    // --- Initial Calls ---
    updateGlobalUserDisplay();
    renderOrders();
    renderAddressBook();
});