document.addEventListener('DOMContentLoaded', function() {
    const partnershipForm = document.querySelector('#partnership form');

    if (partnershipForm) {
        partnershipForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = this.querySelector('input[placeholder="Nguyễn Văn A"]')?.value.trim();
            const phone = this.querySelector('input[placeholder="090..."]')?.value.trim();
            const email = this.querySelector('input[placeholder="email@company.com"]')?.value.trim();
            const message = this.querySelector('textarea')?.value.trim();

            if (!name || !phone || !email || !message) {
                alert('Vui lòng điền đầy đủ các trường thông tin bắt buộc.');
                return;
            }

            alert(`Cảm ơn ${name}! Yêu cầu hợp tác của bạn đã được gửi. Chúng tôi sẽ liên hệ lại sớm nhất có thể.`);

            this.reset();
        });
    }

    const careerLinks = document.querySelectorAll('a[data-job]');
    careerLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const job = this.dataset.job;
            window.location.href = `./ungtuyen.html?job=${job}`;
        });
    });
});