document.addEventListener('DOMContentLoaded', function () {
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault(); // Ngăn chặn việc gửi form theo cách truyền thống

            // Lấy dữ liệu từ form (bạn có thể gửi đi bằng AJAX nếu cần)
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const message = document.getElementById('message').value;

            // Kiểm tra dữ liệu đơn giản
            if (!name || !email || !message) {
                alert('Vui lòng điền đầy đủ các trường bắt buộc.');
                return;
            }

            // Hiển thị thông báo thành công
            // Trong một ứng dụng thực tế, bạn sẽ gọi API ở đây
            alert('Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm nhất có thể.');

            // Xóa nội dung form sau khi gửi
            contactForm.reset();
        });
    }
});