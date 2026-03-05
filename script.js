// ==========================================
// CẤU HÌNH THÔNG TIN CHO 1 NGƯỜI DUY NHẤT (PHƯỢNG - XANH LÁ)
// ==========================================
const CORRECT_PIN = "8383"; // Mã PIN mở khóa của bạn Phượng

const GREETING = "Hello bạn ,";
const MESSAGE = "Chúc bạn 8/3 vui vẻ, ngày càng xinh đẹp và tốt nghiệp ngôi trường mong muốn.";

let currentPin = "";
let textToType = MESSAGE;

// --- LOGIC BÀN PHÍM SỐ ---
function updateDots() {
    const dots = document.querySelectorAll(".dot");
    dots.forEach((dot, index) => {
        if (index < currentPin.length) {
            dot.classList.add("active");
        } else {
            dot.classList.remove("active");
        }
    });
}

function addNumber(num) {
    if (currentPin.length < 4) {
        currentPin += num;
        updateDots();
        document.getElementById("error-msg").style.display = "none";

        // Tự động kiểm tra khi đủ 4 số
        if (currentPin.length === 4) {
            setTimeout(checkPin, 200);
        }
    }
}

function clearPin() {
    currentPin = "";
    updateDots();
    document.getElementById("error-msg").style.display = "none";
}

function checkPin() {
    if (currentPin === CORRECT_PIN) {
        // 1. Ẩn màn hình đăng nhập, hiện màn hình chính
        document.getElementById("login-screen").classList.add("hidden");
        document.getElementById("main-screen").classList.remove("hidden");

        // (Mặc định CSS của bạn đã là màu xanh lá nên không cần đổi theme ở đây nữa)

        // 2. Gắn thông tin vào giao diện
        document.getElementById("letter-greeting").innerText = GREETING;

    } else {
        document.getElementById("error-msg").style.display = "block";
        currentPin = "";
        updateDots();
    }
}

// --- LOGIC MODAL & TYPEWRITER ---
function openModal(modalId) {
    document.getElementById(modalId).classList.remove("hidden");
    if (modalId === 'letter-modal') {
        startTypewriter();
    }
    // Reset input khi mở cửa sổ nhập tên và focus vào nó
    if (modalId === 'name-input-modal') {
        const nameInput = document.getElementById('recipient-name-input');
        nameInput.value = '';
        setTimeout(() => nameInput.focus(), 100); // Thêm delay nhỏ để đảm bảo modal đã hiện
    }
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.add("hidden");
}

function generateCertificate() {
    const nameInput = document.getElementById('recipient-name-input');
    const recipientName = nameInput.value.trim();

    if (recipientName) {
        // Cập nhật tên trên giấy chứng nhận
        document.getElementById('cert-recipient-name').innerText = recipientName;

        // Đóng cửa sổ nhập tên và mở giấy chứng nhận
        closeModal('name-input-modal');
        openModal('certificate-modal');
    } else {
        alert('Vui lòng nhập tên người nhận nhé!');
        nameInput.focus();
    }
}

function downloadCertificate() {
    const certificateElement = document.querySelector(".certificate-container");
    const recipientName = document.getElementById('cert-recipient-name').innerText;
    const fileName = `ChungNhan_${recipientName.replace(/ /g, '_')}.png`;

    // Use html2canvas to capture the element
    html2canvas(certificateElement, {
        useCORS: true, // To handle external images from imgur
        scale: 2, // Increase resolution for better quality
        backgroundColor: null // Use the element's actual background
    }).then(canvas => {
        // Create a link to download the image
        const link = document.createElement('a');
        link.download = fileName;
        link.href = canvas.toDataURL('image/png');
        link.click();
    }).catch(err => {
        console.error('Oops, something went wrong!', err);
        alert('Đã có lỗi xảy ra khi tạo ảnh, vui lòng thử lại!');
    });
}

let typeIndex = 0;
let isTyping = false;

function startTypewriter() {
    if (isTyping) return;
    const textElement = document.getElementById("typewriter-text");
    textElement.innerHTML = "";
    typeIndex = 0;
    isTyping = true;

    function type() {
        if (typeIndex < textToType.length) {
            textElement.innerHTML += textToType.charAt(typeIndex);
            typeIndex++;
            setTimeout(type, 80);
        } else {
            isTyping = false;
        }
    }
    type();
}

// --- LOGIC GIFT MODAL ---
function toggleFullscreen() {
    const giftBox = document.getElementById("gift-box");
    const expandIcon = document.getElementById("expand-icon");
    giftBox.classList.toggle("fullscreen");
    if (giftBox.classList.contains("fullscreen")) {
        expandIcon.innerHTML = "🗗";
    } else {
        expandIcon.innerHTML = "⛶";
    }
}