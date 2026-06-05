// Global State Management
let currentLang = 'EN';
let chartInstance = null;

// Multi-language Lexicon Dictionary 
const languages = {
    EN: {
        'nav-dashboard': '<i class="fa-solid fa-chart-pie w-5"></i> Dashboard',
        'nav-accounts': '<i class="fa-solid fa-wallet w-5"></i> Accounts',
        'nav-transactions': '<i class="fa-solid fa-money-bill-transfer w-5"></i> Transactions',
        'nav-customers': '<i class="fa-solid fa-users w-5"></i> Customers',
        'nav-settings': '<i class="fa-solid fa-gear w-5"></i> Settings',
        'header-title': 'Bank Dashboard',
        'btn-refresh': 'Refresh',
        'card-balance': 'Total Balance',
        'card-accounts': 'Total Accounts',
        'card-txns': 'Transactions (This Month)',
        'card-loans': 'Pending Loans',
        'chart-title': 'Balance Overview (last 6 months)',
        'actions-title': 'Quick Actions',
        'btn-send': 'Send Money',
        'btn-loan': 'Apply Loan',
        'btn-view-all': 'View All Transactions',
        'table-title': 'Recent Transactions',
        'table-view-all': 'View All',
        'th-date': 'Date',
        'th-desc': 'Description',
        'th-amount': 'Amount',
        'th-status': 'Status',
        'modal-send-title': 'Transfer Funds',
        'modal-loan-title': 'Apply for Loan',
        'label-account': 'Account Number',
        'label-amount': 'Amount',
        'label-note': 'Note / Reference',
        'label-loan-amount': 'Loan Amount',
        'label-loan-type': 'Loan Type',
        'btn-submit-send': 'Send',
        'btn-submit-apply': 'Apply',
        'opt-personal': 'Personal Loan',
        'opt-business': 'Business Loan',
        'opt-home': 'Home Loan'
    },
    BN: {
        'nav-dashboard': '<i class="fa-solid fa-chart-pie w-5"></i> ড্যাশবোর্ড',
        'nav-accounts': '<i class="fa-solid fa-wallet w-5"></i> অ্যাকাউন্টস',
        'nav-transactions': '<i class="fa-solid fa-money-bill-transfer w-5"></i> লেনদেন',
        'nav-customers': '<i class="fa-solid fa-users w-5"></i> গ্রাহকগণ',
        'nav-settings': '<i class="fa-solid fa-gear w-5"></i> সেটিংস',
        'header-title': 'ব্যাংক ড্যাশবোর্ড',
        'btn-refresh': 'রিফ্রেশ',
        'card-balance': 'মোট ব্যালেন্স',
        'card-accounts': 'মোট অ্যাকাউন্ট',
        'card-txns': 'লেনদেন (চলতি মাস)',
        'card-loans': 'বকেয়া ঋণ',
        'chart-title': 'ব্যালেন্স ওভারভিউ (গত ৬ মাস)',
        'actions-title': 'দ্রুত পদক্ষেপ',
        'btn-send': 'টাকা পাঠান',
        'btn-loan': 'ঋণের আবেদন',
        'btn-view-all': 'সব লেনদেন দেখুন',
        'table-title': 'সাম্প্রতিক লেনদেন',
        'table-view-all': 'সব দেখুন',
        'th-date': 'তারিখ',
        'th-desc': 'বিবরণ',
        'th-amount': 'পরিমাণ',
        'th-status': 'স্ট্যাটাস',
        'modal-send-title': 'তহবিল স্থানান্তর',
        'modal-loan-title': 'ঋণের জন্য আবেদন',
        'label-account': 'অ্যাকাউন্ট নম্বর',
        'label-amount': 'টাকার পরিমাণ',
        'label-note': 'নোট / রেফারেন্স',
        'label-loan-amount': 'ঋণের পরিমাণ',
        'label-loan-type': 'ঋণের ধরন',
        'btn-submit-send': 'পাঠান',
        'btn-submit-apply': 'আবেদন করুন',
        'opt-personal': 'ব্যক্তিগত ঋণ',
        'opt-business': 'ব্যবসায়িক ঋণ',
        'opt-home': 'হোম লোন'
    }
};

// Handle Language Switch UI render
function switchLanguage() {
    currentLang = currentLang === 'EN' ? 'BN' : 'EN';
    document.getElementById('langToggle').innerText = currentLang === 'EN' ? 'BN' : 'EN';
    
    document.querySelectorAll('[data-lang-key]').forEach(element => {
        const key = element.getAttribute('data-lang-key');
        if (languages[currentLang][key]) {
            element.innerHTML = languages[currentLang][key];
        }
    });
    
    // Dynamically update Chart configuration based on language context
    updateChartThemeOrLanguage();
}

// Live Time ticking engine
function startLiveTime() {
    setInterval(() => {
        const now = new Date();
        document.getElementById('liveTime').innerText = now.toLocaleTimeString();
    }, 1000);
}

// Light & Dark Mode Switch Controller
function initThemeControl() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const htmlElement = document.documentElement;

    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        htmlElement.setAttribute('data-theme', newTheme);
        
        // Icon swap representation
        if (newTheme === 'dark') {
            themeIcon.className = 'fa-solid fa-sun text-sm text-amber-400';
        } else {
            themeIcon.className = 'fa-solid fa-moon text-sm';
        }
        updateChartThemeOrLanguage();
    });
}

// Modal Control Operations
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.add('modal-active');
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.remove('modal-active');
}

// Render dynamic analytic Chart via Chart.js Library
function initChart() {
    const ctx = document.getElementById('balanceChart').getContext('2d');
    
    // Soft subtle orange gradient setup for human brain satisfaction
    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, 'rgba(245, 158, 11, 0.4)');
    gradient.addColorStop(1, 'rgba(245, 158, 11, 0.0)');

    chartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Total Balance ($)',
                data: [52000, 55000, 59000, 61000, 66000, 101001],
                borderColor: '#f59e0b',
                borderWidth: 3,
                backgroundColor: gradient,
                fill: true,
                tension: 0.4,
                pointRadius: 0,
                pointHoverRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                x: { grid: { display: false }, ticks: { color: '#94a3b8' } },
                y: { grid: { color: 'rgba(148, 163, 184, 0.1)' }, ticks: { color: '#94a3b8' } }
            }
        }
    });
}

// Real-time synchronization of chart metrics alongside general system updates
function updateChartThemeOrLanguage() {
    if (!chartInstance) return;
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const months = currentLang === 'EN' ? ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'] : ['জানু', 'ফেব্রু', 'মার্চ', 'এপ্রিল', 'মে', 'জুন'];
    
    chartInstance.data.labels = months;
    chartInstance.options.scales.x.ticks.color = isDark ? '#94a3b8' : '#64748b';
    chartInstance.options.scales.y.ticks.color = isDark ? '#94a3b8' : '#64748b';
    chartInstance.update();
}

// Application Lifecycle Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    startLiveTime();
    initThemeControl();
    initChart();
    document.getElementById('langToggle').addEventListener('click', switchLanguage);
});
