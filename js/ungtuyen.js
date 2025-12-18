document.addEventListener('DOMContentLoaded', function() {
    // --- Get Job Title from URL ---
    const urlParams = new URLSearchParams(window.location.search);
    const job = urlParams.get('job');

    const jobTitles = {
        'barista': 'Barista Chuyên Nghiệp',
        'waiter': 'Nhân viên Phục vụ',
        'manager': 'Quản lý Cửa hàng'
    };

    const jobDescriptionElement = document.getElementById('job-title-description');
    const selectedJobTitle = jobTitles[job] || 'Vị trí bạn quan tâm';

    if (jobDescriptionElement) {
        jobDescriptionElement.innerHTML = `Vị trí: <span class="text-white font-medium">${selectedJobTitle}</span> — Hãy điền thông tin bên dưới để ứng tuyển.`;
    }

    // --- CV Upload Logic ---
    const fileInput = document.querySelector('input[type="file"]');
    const fileUploadText = document.querySelector('.group.relative p.text-lg');

    if (fileInput && fileUploadText) {
        fileInput.addEventListener('change', function() {
            if (this.files && this.files.length > 0) {
                fileUploadText.textContent = this.files[0].name;
                fileUploadText.classList.add('text-primary');
            } else {
                fileUploadText.textContent = 'Kéo thả hoặc nhấn để tải lên';
                fileUploadText.classList.remove('text-primary');
            }
        });
    }

    // --- Form Submission Logic ---
    const applicationForm = document.querySelector('.flex.flex-col.gap-6.rounded-2xl');
    const submitButton = applicationForm.querySelector('button[type="submit"]'); // Assuming it will be type submit

    if (applicationForm && submitButton) {
        applicationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const fullname = document.getElementById('fullname').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;

            if (!fullname || !email || !phone) {
                alert('Vui lòng điền đầy đủ thông tin cá nhân.');
                return;
            }
            alert(`Cảm ơn ${fullname}! Đơn ứng tuyển cho vị trí ${selectedJobTitle} của bạn đã được gửi thành công. Chúng tôi sẽ liên hệ lại sớm.`);
            this.reset();
            fileUploadText.textContent = 'Kéo thả hoặc nhấn để tải lên';
            fileUploadText.classList.remove('text-primary');
        });
    }
});