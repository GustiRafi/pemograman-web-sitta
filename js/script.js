// Data Initialization (LocalStorage Sync)
function initData() {
    if (!localStorage.getItem('dataPengguna')) {
        localStorage.setItem('dataPengguna', JSON.stringify(dataPengguna));
    }
    if (!localStorage.getItem('dataBahanAjar')) {
        localStorage.setItem('dataBahanAjar', JSON.stringify(dataBahanAjar));
    }
}

function getUsers() {
    return JSON.parse(localStorage.getItem('dataPengguna')) || [];
}

function getStok() {
    return JSON.parse(localStorage.getItem('dataBahanAjar')) || [];
}

function saveUsers(users) {
    localStorage.setItem('dataPengguna', JSON.stringify(users));
}

function saveStok(stok) {
    localStorage.setItem('dataBahanAjar', JSON.stringify(stok));
}

// Greeting Logic
function updateGreeting() {
    const greetingEl = document.getElementById('greeting');
    if (!greetingEl) return;

    const hour = new Date().getHours();
    let greeting = "Selamat Malam";

    if (hour >= 5 && hour < 12) greeting = "Selamat Pagi";
    else if (hour >= 12 && hour < 15) greeting = "Selamat Siang";
    else if (hour >= 15 && hour < 18) greeting = "Selamat Sore";

    greetingEl.textContent = greeting;
}

// User Session Handling
function checkSession() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const isLoginPage = window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/');
    
    if (!user && !isLoginPage) {
        window.location.href = 'index.html';
    } else if (user) {
        const userNameEl = document.getElementById('userName');
        if (userNameEl) userNameEl.textContent = user.nama;
    }
}

function logout() {
    Swal.fire({
        title: 'Konfirmasi Keluar',
        text: "Apakah Anda yakin ingin keluar dari sistem?",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#e11d48',
        cancelButtonColor: '#1e293b',
        confirmButtonText: 'Ya, Keluar',
        cancelButtonText: 'Batal',
        background: '#0f172a',
        color: '#f8fafc'
    }).then((result) => {
        if (result.isConfirmed) {
            localStorage.removeItem('currentUser');
            window.location.href = 'index.html';
        }
    });
}

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    initData();
    checkSession();
    updateGreeting();
    setActiveLink();
});

// Tracking Search Logic
const trackingForm = document.getElementById('trackingForm');
if (trackingForm) {
    trackingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const noDO = document.getElementById('noDO').value;
        window.location.href = `tracking.html?no=${noDO}`;
    });
}

// Active Link Handler
function setActiveLink() {
    const currentPath = window.location.pathname.split('/').pop();
    const links = document.querySelectorAll('.nav-links a');
    
    links.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    checkSession();
    updateGreeting();
    setActiveLink();
});
