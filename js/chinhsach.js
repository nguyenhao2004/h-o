document.addEventListener('DOMContentLoaded', function () {
    const checkBtn = document.getElementById('address-checker-btn');
    const addressInput = document.getElementById('address-checker-input');
    const resultContainer = document.getElementById('address-checker-result');

    // Danh sách các quận/khu vực được phục vụ (dữ liệu giả)
    const serviceableDistricts = [
        'quận 1', 'q1', 'quan 1',
        'quận 3', 'q3', 'quan 3',
        'quận 4', 'q4', 'quan 4',
        'quận 5', 'q5', 'quan 5',
        'quận 10', 'q10', 'quan 10',
        'bình thạnh', 'binh thanh',
        'phú nhuận', 'phu nhuan',
        'ba đình', 'ba dinh',
        'hoàn kiếm', 'hoan kiem',
        'đống đa', 'dong da',
        'hai bà trưng', 'hai ba trung'
    ];

    function checkServiceability() {
        if (!addressInput || !resultContainer) return;

        const query = addressInput.value.toLowerCase().trim();
        resultContainer.innerHTML = ''; // Xóa kết quả cũ

        if (!query) {
            resultContainer.innerHTML = `<p class="text-yellow-500">Vui lòng nhập địa chỉ của bạn để kiểm tra.</p>`;
            return;
        }

        const isServiceable = serviceableDistricts.some(district => query.includes(district));

        if (isServiceable) {
            resultContainer.innerHTML = `<p class="text-green-400">Tuyệt vời! Chúng tôi có giao hàng đến khu vực của bạn.</p>`;
        } else {
            resultContainer.innerHTML = `<p class="text-red-400">Rất tiếc, chúng tôi chưa hỗ trợ giao hàng đến khu vực này.</p>`;
        }
    }

    checkBtn?.addEventListener('click', checkServiceability);
    addressInput?.addEventListener('keypress', (e) => e.key === 'Enter' && checkServiceability());
});