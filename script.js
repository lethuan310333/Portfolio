// Dữ liệu chi tiết 6 mục cho 3 dự án
const PROJECTS_DATA = {
  portfolio: {
    kicker: "Website · HTML5 · CSS3 · JavaScript thuần",
    title: "Trang Portfolio Cá Nhân",
    origin:
      "Đồ án cuối kỳ môn Thiết kế Web cơ bản, thực hiện cá nhân. Hoàn thiện đủ 8 khu vực nội dung, giao diện responsive, chế độ Sáng/Tối, lọc dự án, hộp thoại chi tiết và biểu mẫu liên hệ mô phỏng.",
    problem:
      "Xây dựng trang hồ sơ trực tuyến tối giản, dễ đọc để giới thiệu bản thân, kỹ năng, dự án và quá trình học tập bằng HTML5, CSS3 và JavaScript thuần.",
    features: [
      "Thanh điều hướng đến từng mục nội dung và menu thu gọn trên điện thoại.",
      "Chuyển giao diện Sáng/Tối và lưu lại lựa chọn bằng localStorage.",
      "Lọc dự án theo danh mục (Tất cả, Ứng dụng, Website).",
      "Hộp thoại xem chi tiết dự án, đóng bằng nút Đóng hoặc bấm ra ngoài.",
      "Kiểm tra dữ liệu biểu mẫu liên hệ và nút cuộn về đầu trang.",
    ],
    contribution:
      "Thực hiện độc lập: thiết kế bố cục và màu sắc, viết cấu trúc HTML5 ngữ nghĩa, định dạng giao diện bằng CSS3 và viết 6 chức năng bằng JavaScript thuần.",
    challenges:
      "Căn chỉnh thanh điều hướng và khung ảnh dự án sao cho không tràn ngang trên màn hình nhỏ 390px và 768px. Mình dùng Flexbox kết hợp Media Queries để tự điều chỉnh bố cục theo từng kích thước màn hình.",
    result:
      "Trang hiển thị rõ ràng ở 390px, 768px và 1280px, không có lỗi Console. Rút ra kinh nghiệm tổ chức mã nguồn gọn gàng, tách riêng HTML, CSS và JavaScript.",
    linkUrl: "https://github.com/lethuan310333/Portfolio",
    linkLabel: "Xem mã nguồn trên GitHub ↗",
  },

  greeting: {
    kicker: "Website · HTML5 · CSS · JavaScript · GitHub Pages",
    title: "Thiệp Chúc Mừng 20/10 Trực Tuyến",
    origin:
      "Dự án cá nhân ngoài học phần, làm để tặng các bạn nữ trong nhóm nhân dịp 20/10. Đã hoàn thiện và triển khai thực tế trên GitHub Pages.",
    problem:
      "Tạo tấm thiệp điện tử sinh động, dễ gửi qua một đường dẫn và mở xem thuận tiện trên điện thoại.",
    features: [
      "Màn hình mở phong bì thiệp khi người xem chạm vào.",
      "Thẻ lời chúc riêng cho từng bạn nữ với hiệu ứng gõ chữ.",
      "Nút tạo thêm lời chúc tự động và lời chúc dự phòng khi mất kết nối.",
      "Thư viện ảnh kỷ niệm, hiệu ứng chuyển động CSS và nhạc nền.",
    ],
    contribution:
      "Lên ý tưởng các màn hình, xây dựng giao diện bằng CSS, lập trình hiệu ứng bằng JavaScript và xuất bản lên GitHub Pages.",
    challenges:
      "Bố cục nhiều màn hình dễ bị lệch trên điện thoại nhỏ nên mình kiểm thử trực tiếp trên di động và nén giảm dung lượng ảnh để trang tải nhanh hơn.",
    result:
      "Thiệp hoạt động ổn định và được gửi tặng đúng dịp 20/10. Rút ra kinh nghiệm tối ưu dung lượng hình ảnh và quản lý mã nguồn công khai an toàn hơn.",
    linkUrl: "https://lethuan310333.github.io/20_10cuachiem/",
    linkLabel: "Mở bản Demo trực tuyến ↗",
  },

  oop: {
    kicker: "Ứng dụng · Java OOP · Kế thừa & Đa hình",
    title: "Ứng dụng Quản lý Ứng viên (Java OOP)",
    origin:
      "Bài tập thực hành học phần Lập trình hướng đối tượng, thực hiện cá nhân. Hoàn thiện chương trình chạy trên console với danh sách lưu tạm trong ArrayList.",
    problem:
      "Quản lý 3 nhóm ứng viên (Experience, Fresher, Intern) có chung thông tin cơ bản và khác thuộc tính chuyên môn trong cùng một danh sách mà không lặp code.",
    features: [
      "Lớp trừu tượng STAFF chứa thông tin chung và 3 lớp con Experience, Fresher, Intern kế thừa.",
      "Thêm ứng viên theo từng loại và kiểm tra trùng mã trước khi lưu.",
      "Xuất toàn bộ danh sách, tìm kiếm và xóa ứng viên theo mã.",
      "Menu console chọn chức năng bằng switch...case.",
    ],
    contribution:
      "Tự thiết kế các lớp đối tượng, cài đặt lớp ListStaff quản lý ArrayList<STAFF>, ghi đè phương thức Nhap() và Xuat(), và đẩy mã nguồn lên GitHub.",
    challenges:
      "Khi nhập số rồi nhập chuỗi bằng Scanner hay bị trôi lệnh. Mình chuyển sang đọc dữ liệu bằng nextLine() rồi ép kiểu sang số để tránh lỗi.",
    result:
      "Chương trình chạy ổn định các chức năng thêm, xem, tìm, xóa. Hiểu rõ cách áp dụng tính kế thừa và đa hình trong Java.",
    linkUrl: "https://github.com/lethuan310333/QuanLiUngCuVien",
    linkLabel: "Xem mã nguồn trên GitHub ↗",
  },
};

// 1. CHUYỂN GIAO DIỆN SÁNG / TỐI VÀ LƯU LOCALSTORAGE
const themeBtn = document.getElementById("theme-toggle");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
  themeBtn.textContent = "☀ Sáng";
}

themeBtn.addEventListener("click", function () {
  const isDark = document.body.classList.toggle("dark-mode");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  themeBtn.textContent = isDark ? "☀ Sáng" : "☾ Tối";
});

// 2. MENU THU GỌN TRÊN ĐIỆN THOẠI
const menuBtn = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuBtn.addEventListener("click", function () {
  navMenu.classList.toggle("is-open");
  menuBtn.classList.toggle("is-active");
});

navMenu.querySelectorAll(".nav-item").forEach(function (link) {
  link.addEventListener("click", function () {
    navMenu.classList.remove("is-open");
    menuBtn.classList.remove("is-active");
  });
});

// 3. LỌC DỰ ÁN THEO DANH MỤC
const filterBtns = document.querySelectorAll(".filter-tab");
const projectCards = document.querySelectorAll(".work-item");

filterBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const filter = btn.dataset.filter;

    filterBtns.forEach(function (item) {
      item.classList.toggle("is-active", item === btn);
    });

    projectCards.forEach(function (card) {
      const isMatch = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !isMatch);
    });
  });
});

// 4. HỘP THOẠI CHI TIẾT DỰ ÁN
const modal = document.getElementById("case-modal");
const modalPanel = document.getElementById("modal-panel");

function openModal(key) {
  const p = PROJECTS_DATA[key];
  if (!p) return;

  document.getElementById("modal-kicker").textContent = p.kicker;
  document.getElementById("modal-title").textContent = p.title;
  document.getElementById("modal-origin").textContent = p.origin;
  document.getElementById("modal-problem").textContent = p.problem;
  document.getElementById("modal-contribution").textContent = p.contribution;
  document.getElementById("modal-challenges").textContent = p.challenges;
  document.getElementById("modal-result").textContent = p.result;

  const modalLink = document.getElementById("modal-link");
  modalLink.href = p.linkUrl;
  modalLink.textContent = p.linkLabel;

  const featuresList = document.getElementById("modal-features");
  featuresList.innerHTML = "";
  p.features.forEach(function (text) {
    const li = document.createElement("li");
    li.textContent = text;
    featuresList.appendChild(li);
  });

  modalPanel.scrollTop = 0;
  modal.classList.add("is-open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("is-open");
  document.body.style.overflow = "";
}

document.querySelectorAll(".work-trigger").forEach(function (btn) {
  btn.addEventListener("click", function () {
    openModal(btn.dataset.project);
  });
});

document.getElementById("modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", function (e) {
  if (e.target === modal) closeModal();
});

// 5. KIỂM TRA FORM LIÊN HỆ
const form = document.getElementById("contact-form");
const nameInput = document.getElementById("sender-name");
const emailInput = document.getElementById("sender-email");
const subjectInput = document.getElementById("sender-subject");
const messageInput = document.getElementById("sender-message");

const errName = document.getElementById("err-name");
const errEmail = document.getElementById("err-email");
const errSubject = document.getElementById("err-subject");
const errMessage = document.getElementById("err-message");
const notice = document.getElementById("form-notice");

function isValidEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
}

function showError(input, errorBox, message) {
  input.classList.add("is-invalid");
  errorBox.textContent = message;
}

function clearError(input, errorBox) {
  input.classList.remove("is-invalid");
  errorBox.textContent = "";
}

function checkName() {
  if (nameInput.value.trim() === "") {
    showError(nameInput, errName, "Vui lòng nhập họ và tên.");
    return false;
  }
  clearError(nameInput, errName);
  return true;
}

function checkEmail() {
  const email = emailInput.value.trim();
  if (email === "") {
    showError(emailInput, errEmail, "Vui lòng nhập địa chỉ email.");
    return false;
  }
  if (!isValidEmail(email)) {
    showError(emailInput, errEmail, "Email chưa đúng định dạng (ví dụ: ten@gmail.com).");
    return false;
  }
  clearError(emailInput, errEmail);
  return true;
}

function checkSubject() {
  const subject = subjectInput.value.trim();
  if (subject === "") {
    showError(subjectInput, errSubject, "Vui lòng nhập chủ đề.");
    return false;
  }
  if (subject.length < 5) {
    showError(subjectInput, errSubject, "Chủ đề cần có ít nhất 5 ký tự.");
    return false;
  }
  clearError(subjectInput, errSubject);
  return true;
}

function checkMessage() {
  const message = messageInput.value.trim();
  if (message === "") {
    showError(messageInput, errMessage, "Vui lòng nhập nội dung lời nhắn.");
    return false;
  }
  if (message.length < 20) {
    showError(messageInput, errMessage, "Nội dung lời nhắn cần có ít nhất 20 ký tự.");
    return false;
  }
  clearError(messageInput, errMessage);
  return true;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const isNameOk = checkName();
  const isEmailOk = checkEmail();
  const isSubjectOk = checkSubject();
  const isMessageOk = checkMessage();

  if (isNameOk && isEmailOk && isSubjectOk && isMessageOk) {
    notice.textContent = "Dữ liệu đã nhập hợp lệ. Đây là biểu mẫu mô phỏng, thông tin chưa được gửi.";
    notice.classList.add("is-visible");
    form.reset();
  } else {
    notice.classList.remove("is-visible");
  }
});

// 6. CUỘN VỀ ĐẦU TRANG
document.getElementById("back-to-top").addEventListener("click", function () {
  window.scrollTo(0, 0);
});