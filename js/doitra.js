document.addEventListener('DOMContentLoaded', function () {
    const returnForm = document.getElementById('return-request-form');

    if (returnForm) {
        returnForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const orderIdInput = document.getElementById('return-order-id');
            const phoneInput = document.getElementById('return-phone');
            const reasonSelect = document.getElementById('return-reason');

            const orderId = orderIdInput ? orderIdInput.value.trim() : '';
            const phone = phoneInput ? phoneInput.value.trim() : '';
            const reason = reasonSelect ? reasonSelect.value : '';

            if (!orderId || !phone || !reason) {
                alert('Vui lòng điền đầy đủ Mã đơn hàng, Số điện thoại và chọn Lý do đổi trả.');
                return;
            }

            // Simulate form submission
            alert(`Yêu cầu đổi trả cho đơn hàng ${orderId} đã được gửi thành công. Chúng tôi sẽ liên hệ với bạn qua số điện thoại ${phone} để xác nhận. Cảm ơn bạn!`);

            this.reset();
        });
    }
});