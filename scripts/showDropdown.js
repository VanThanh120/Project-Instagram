document.addEventListener('DOMContentLoaded', () => {
  const daySelect = document.getElementById('day-select');
  const monthSelect = document.getElementById('month-select');
  const yearSelect = document.getElementById('year-select');

  // 1. Tự động sinh dữ liệu option vào thẻ select gốc
  // Sinh Ngày (1 - 31)
  daySelect.innerHTML = '<option value="">Ngày</option>';
  for (let i = 1; i <= 31; i++) {
    daySelect.innerHTML += `<option value="${i}">${i}</option>`;
  }

  // Sinh Tháng (1 - 12)
  monthSelect.innerHTML = '<option value="">Tháng</option>';
  for (let i = 1; i <= 12; i++) {
    monthSelect.innerHTML += `<option value="${i}">Tháng ${i}</option>`;
  }

  // Sinh Năm (Ví dụ từ năm 1970 đến năm hiện tại 2026)
  yearSelect.innerHTML = '<option value="">Năm</option>';
  const currentYear = new Date().getFullYear();
  for (let i = currentYear; i >= 1970; i--) {
    yearSelect.innerHTML += `<option value="${i}">${i}</option>`;
  }

  // 2. Hàm chuyển đổi thẻ select gốc thành giao diện DIV custom
  function createCustomSelect(selectElement) {
    const options = selectElement.querySelectorAll('option');
    const placeholderText = options[0] ? options[0].textContent : '';

    // Tạo cấu trúc bao bọc wrapper
    const wrapper = document.createElement('div');
    wrapper.className = 'custom-select-wrapper';

    const customSelect = document.createElement('div');
    customSelect.className = 'custom-select';

    const trigger = document.createElement('div');
    trigger.className = 'select-trigger';
    trigger.textContent = placeholderText;

    const optionsContainer = document.createElement('div');
    optionsContainer.className = 'custom-options';

    // Duyệt và chuyển toàn bộ option thành các thẻ div
    options.forEach((option, index) => {
      // Bỏ qua option đầu tiên làm placeholder (Chữ Ngày/Tháng/Năm)
      if (index === 0) return;

      const optDiv = document.createElement('div');
      optDiv.className = 'custom-option';
      optDiv.textContent = option.textContent;
      optDiv.setAttribute('data-value', option.value);

      // Sự kiện chọn một dòng option số
      optDiv.addEventListener('click', function (e) {
        e.stopPropagation();
        trigger.textContent = this.textContent;
        selectElement.value = this.getAttribute('data-value'); // Gán giá trị vào select gốc

        // Đổi màu highlight cho item được chọn
        optionsContainer.querySelectorAll('.custom-option').forEach(el => el.classList.remove('selected'));
        this.classList.add('selected');

        customSelect.classList.remove('open');
      });

      optionsContainer.appendChild(optDiv);
    });

    // Mở/Đóng khi click vào ô trigger chính
    trigger.addEventListener('click', function (e) {
      e.stopPropagation();
      // Đóng tất cả dropdown khác trước khi mở cái này
      document.querySelectorAll('.custom-select').forEach(el => {
        if (el !== customSelect) el.classList.remove('open');
      });
      customSelect.classList.toggle('open');
    });

    // Lắp ghép cây thư mục DOM thay thế
    customSelect.appendChild(trigger);
    customSelect.appendChild(optionsContainer);
    wrapper.appendChild(customSelect);

    // Chèn cấu trúc mới ngay sau thẻ select cũ
    selectElement.parentNode.insertBefore(wrapper, selectElement.nextSibling);
  }

  // Chạy hàm tạo giao diện cho cả 3 thẻ select
  createCustomSelect(daySelect);
  createCustomSelect(monthSelect);
  createCustomSelect(yearSelect);

  // Đóng toàn bộ dropdown nếu click bất kỳ đâu ngoài màn hình
  window.addEventListener('click', () => {
    document.querySelectorAll('.custom-select').forEach(el => el.classList.remove('open'));
  });
});