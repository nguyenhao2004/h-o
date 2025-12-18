document.addEventListener('DOMContentLoaded', function () {
    const partnershipForm = document.querySelector('#contact-form form');

    if (partnershipForm) {
        partnershipForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Lấy giá trị từ các trường trong form
            const company = this.querySelector('#company')?.value.trim();
            const name = this.querySelector('#name')?.value.trim();
            const email = this.querySelector('#email')?.value.trim();
            const phone = this.querySelector('#phone')?.value.trim();
            const type = this.querySelector('#type')?.value;
            const message = this.querySelector('#message')?.value.trim();

            // Kiểm tra các trường bắt buộc
            if (!company || !name || !email || !phone || !type) {
                alert('Vui lòng điền đầy đủ các trường thông tin bắt buộc.');
                return;
            }

            // Hiển thị thông báo thành công và reset form
            alert(`Cảm ơn ${name} từ công ty ${company}! Yêu cầu hợp tác của bạn đã được gửi. Chúng tôi sẽ liên hệ lại sớm nhất có thể.`);

            this.reset();
        });
    }
});