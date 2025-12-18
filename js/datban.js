document.addEventListener('DOMContentLoaded', function () {
    // --- Element Selections ---
    const calendarMonthYear = document.querySelector('p.text-gray-900.dark\\:text-white.text-base.font-bold');
    const timeSlots = document.querySelectorAll('div.flex.flex-wrap.gap-2 button');
    const guestCountSpan = document.getElementById('guest-count');
    const increaseGuestBtn = document.getElementById('increase-guests');
    const decreaseGuestBtn = document.getElementById('decrease-guests');
    const tableSeats = document.querySelectorAll('.table-seat');
    const confirmButton = document.getElementById('confirm-booking-btn');
    const nameInput = document.querySelector('input[placeholder="Nguyễn Văn A"]');
    const phoneInput = document.querySelector('input[placeholder="0912 345 678"]');
    const emailInput = document.querySelector('input[placeholder="example@email.com"]');

    // Modal elements
    const confirmationModal = document.getElementById('confirmation-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');

    // Summary elements
    const summaryTimeEl = document.getElementById('summary-time');
    const summaryGuestsEl = document.getElementById('summary-guests');
    const summaryTableEl = document.getElementById('summary-table');

    // --- State Variables ---
    const today = new Date();
    let currentMonth = today.getMonth();
    let currentYear = today.getFullYear();

    let selectedDate = today.getDate().toString();
    let selectedTime = '18:30';
    let guestCount = 2;
    let selectedTable = 'T3';
    let selectedTableDescription = 'Bàn T3 (Cửa sổ)';

    // --- Functions ---
    function renderCalendar(month, year) {
        if (calendarMonthYear) {
            calendarMonthYear.textContent = `Tháng ${month + 1} ${year}`;
        }

        const calendarGrid = document.querySelector('.grid.grid-cols-7.gap-1');
        if (!calendarGrid) return;

        // Clear existing days
        calendarGrid.innerHTML = '';

        const firstDayOfMonth = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        // Add empty slots for days before the 1st
        for (let i = 0; i < firstDayOfMonth; i++) {
            calendarGrid.innerHTML += '<div class="h-10"></div>';
        }

        // Add days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            const dayButton = document.createElement('button');
            dayButton.className = 'h-10 w-10 mx-auto flex items-center justify-center rounded-full text-sm hover:bg-gray-200 dark:hover:bg-[#483623] text-gray-700 dark:text-white';
            dayButton.textContent = day;
            if (day === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
                dayButton.classList.add('bg-primary', 'text-[#221a11]', 'font-bold', 'shadow-lg');
            }
            calendarGrid.appendChild(dayButton);
        }
    }

    function updateSummary() {
        if (summaryTimeEl) summaryTimeEl.textContent = `${selectedTime}, ${selectedDate}/${currentMonth + 1}/${currentYear}`;
        if (summaryGuestsEl) summaryGuestsEl.textContent = `${guestCount} Người lớn`;
        if (summaryTableEl) summaryTableEl.textContent = selectedTableDescription;
    }

    // --- Event Listeners ---

    // Calendar selection (delegated)
    const calendarGrid = document.querySelector('.grid.grid-cols-7.gap-1');
    if (calendarGrid) {
        calendarGrid.addEventListener('click', function(e) {
            if (e.target.tagName === 'BUTTON') {
                // Reset all other days
                this.querySelectorAll('button').forEach(d => d.classList.remove('bg-primary', 'text-[#221a11]', 'font-bold', 'shadow-lg'));
                // Apply active styles to the clicked day
                e.target.classList.add('bg-primary', 'text-[#221a11]', 'font-bold', 'shadow-lg');
                selectedDate = e.target.textContent.trim();
                updateSummary();
            }
        });
    }

    // Time slot selection
    timeSlots.forEach(slot => {
        slot.addEventListener('click', function() {
            // Reset all other time slots
            timeSlots.forEach(s => s.classList.remove('bg-primary', 'text-[#221a11]', 'font-bold', 'shadow-md'));
            // Apply active styles to the clicked slot
            this.classList.add('bg-primary', 'text-[#221a11]', 'font-bold', 'shadow-md');
            selectedTime = this.textContent.trim();
            updateSummary();
        });
    });

    // Guest count
    if (increaseGuestBtn) {
        increaseGuestBtn.addEventListener('click', () => {
            guestCount++;
            guestCountSpan.textContent = guestCount;
            updateSummary();
        });
    }

    if (decreaseGuestBtn) {
        decreaseGuestBtn.addEventListener('click', () => {
            if (guestCount > 1) {
                guestCount--;
                guestCountSpan.textContent = guestCount;
                updateSummary();
            }
        });
    }

    // Table selection
    tableSeats.forEach(seat => {
        if (!seat.classList.contains('reserved')) {
            seat.addEventListener('click', function() {
                // Reset all other seats
                tableSeats.forEach(s => s.classList.remove('selected', 'bg-primary', 'text-[#221a11]', 'font-bold', 'shadow-[0_0_15px_rgba(238,140,43,0.4)]'));
                // Apply active styles to the clicked seat
                this.classList.add('selected', 'bg-primary', 'text-[#221a11]', 'font-bold', 'shadow-[0_0_15px_rgba(238,140,43,0.4)]');
                selectedTable = this.textContent.trim().split(' ')[0] || 'N/A';
                selectedTableDescription = `Bàn ${selectedTable}`; // You can add more logic to get description
                updateSummary();
            });
        }
    });

    // Confirmation button
    if (confirmButton) {
        confirmButton.addEventListener('click', () => {
            const name = nameInput.value.trim();
            const phone = phoneInput.value.trim();
            const email = emailInput.value.trim();

            if (!name || !phone || !email) {
                alert('Vui lòng điền đầy đủ thông tin liên hệ (Họ tên, Số điện thoại, Email).');
                return;
            }

            // Populate and show modal
            if (confirmationModal) {
                document.getElementById('modal-summary-time').textContent = `${selectedTime}, ${selectedDate}/${currentMonth + 1}/${currentYear}`;
                document.getElementById('modal-summary-guests').textContent = `${guestCount} Người lớn`;
                document.getElementById('modal-summary-table').textContent = selectedTableDescription;
                confirmationModal.classList.remove('hidden');
            }
        });
    }

    // Modal close button
    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', () => {
            confirmationModal.classList.add('hidden');
        });
    }

    // --- Initial Call ---
    renderCalendar(currentMonth, currentYear);
    updateSummary();
});