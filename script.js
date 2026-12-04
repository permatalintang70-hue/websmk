// Kredensial Default Login Admin
const ADMIN_USER = "admin";
const ADMIN_PASS = "123456";

let isEditMode = false;

// 1. Fungsi Berpindah Menu Tab
function switchTab(tabId) {
  const contents = document.querySelectorAll('.tab-content');
  const links = document.querySelectorAll('.nav-link');

  contents.forEach(content => content.classList.remove('active'));
  links.forEach(link => link.classList.remove('active'));

  document.getElementById(tabId).classList.add('active');

  const activeLink = Array.from(links).find(link => link.getAttribute('onclick').includes(tabId));
  if (activeLink) activeLink.classList.add('active');
}

// 2. Fungsi Login
document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const user = document.getElementById('username').value;
  const pass = document.getElementById('password').value;

  if (user === ADMIN_USER && pass === ADMIN_PASS) {
    alert("Login Berhasil! Anda masuk sebagai Administrator.");
    localStorage.setItem('isGridaLoggedIn', 'true');
    checkLoginState();
    switchTab('beranda');
  } else {
    alert("Username atau Password salah! (Default: admin / 123456)");
  }
});

// 3. Cek Status Sesi Login
function checkLoginState() {
  const isLoggedIn = localStorage.getItem('isGridaLoggedIn') === 'true';
  const adminPanel = document.getElementById('adminPanel');
  const loginCard = document.getElementById('loginCard');
  const navLoginBtn = document.getElementById('navLoginBtn');

  if (isLoggedIn) {
    adminPanel.style.display = 'block';
    if(loginCard) loginCard.style.display = 'none';
    navLoginBtn.innerText = "Admin Panel";
  } else {
    adminPanel.style.display = 'none';
    if(loginCard) loginCard.style.display = 'block';
    navLoginBtn.innerText = "Login";
    disableEditMode();
  }
}

// 4. Aktifkan / Matikan Mode Edit Teks & Gambar
function toggleEditMode() {
  isEditMode = !isEditMode;
  const editableTexts = document.querySelectorAll('.editable');
  const editableImages = document.querySelectorAll('.editable-img');
  const btnToggle = document.getElementById('btnToggleEdit');

  editableTexts.forEach(el => {
    el.contentEditable = isEditMode;
    if (isEditMode) el.classList.add('editable-active');
    else el.classList.remove('editable-active');
  });

  editableImages.forEach(img => {
    if (isEditMode) {
      img.style.cursor = "pointer";
      img.title = "Klik untuk mengganti gambar";
      img.onclick = function() {
        const newUrl = prompt("Masukkan Link/URL Gambar Baru:", img.src);
        if (newUrl) img.src = newUrl;
      };
    } else {
      img.style.cursor = "default";
      img.onclick = null;
    }
  });

  if (isEditMode) {
    btnToggle.innerText = "❌ Matikan Mode Edit";
    btnToggle.style.background = "#6c757d";
    btnToggle.style.color = "#fff";
    alert("Mode Edit Aktif!\n- Klik pada teks untuk mengubah kata-kata.\n- Klik pada gambar untuk mengganti link gambarnya.");
  } else {
    btnToggle.innerText = "✏️ Aktifkan Mode Edit";
    btnToggle.style.background = "#fca311";
    btnToggle.style.color = "#000";
  }
}

function disableEditMode() {
  isEditMode = false;
  document.querySelectorAll('.editable').forEach(el => {
    el.contentEditable = "false";
    el.classList.remove('editable-active');
  });
}

// 5. Menyimpan Perubahan ke LocalStorage Browser
function saveChanges() {
  const mainHTML = document.querySelector('main').innerHTML;
  localStorage.setItem('gridaWebsiteContent', mainHTML);
  alert("Perubahan teks dan gambar berhasil disimpan!");
}

// 6. Logout
function logout() {
  localStorage.removeItem('isGridaLoggedIn');
  checkLoginState();
  alert("Anda telah logout.");
  location.reload();
}

// Memuat Data Tersimpan Saat Halaman Dibuka
window.onload = function() {
  const savedHTML = localStorage.getItem('gridaWebsiteContent');
  if (savedHTML) {
    document.querySelector('main').innerHTML = savedHTML;
    
    // Pasang kembali event listener form login jika konten dimuat ulang
    const form = document.getElementById('loginForm');
    if (form) {
      form.addEventListener('submit', function(e) {
        e.preventDefault();
        const user = document.getElementById('username').value;
        const pass = document.getElementById('password').value;
        if (user === ADMIN_USER && pass === ADMIN_PASS) {
          alert("Login Berhasil!");
          localStorage.setItem('isGridaLoggedIn', 'true');
          checkLoginState();
          switchTab('beranda');
        } else {
          alert("Username atau Password salah!");
        }
      });
    }
  }
  checkLoginState();
};