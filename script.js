// Inisialisasi ketika halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    // Set tahun di footer
    const currentYear = new Date().getFullYear();
    document.getElementById('currentYear').textContent = currentYear;
    
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });
    
    // Tombol Gabung PMR di navbar
    const btnNavGabung = document.getElementById('btn-nav-gabung');
    if (btnNavGabung) {
        btnNavGabung.addEventListener('click', function(e) {
            e.preventDefault();
            showJoinModal();
        });
    }
    
    // Tombol Gabung PMR di hero
    const btnGabung = document.getElementById('btn-gabung');
    btnGabung.addEventListener('click', function() {
        showJoinModal();
    });
    
    // Tombol Jadwal Kegiatan
    const btnJadwal = document.getElementById('btn-jadwal');
    if (btnJadwal) {
        btnJadwal.addEventListener('click', function() {
            showScheduleModal();
        });
    }
    
    // Filter penghargaan
    const filterBtns = document.querySelectorAll('.filter-btn');
    const awardItems = document.querySelectorAll('.award-item');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            awardItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
    
    // Detail button untuk penghargaan
    const detailBtns = document.querySelectorAll('.detail-btn');
    detailBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const card = this.closest('.card');
            const title = card.querySelector('.card-title').textContent;
            const category = card.querySelector('.badge').textContent;
            showAwardDetail(title, category);
        });
    });
    
    // Share button untuk penghargaan
    const shareBtns = document.querySelectorAll('.share-btn');
    shareBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const card = this.closest('.card');
            const title = card.querySelector('.card-title').textContent;
            showShareOptions(title);
        });
    });
    
    // Form pertanyaan
    const formPertanyaan = document.getElementById('formPertanyaan');
    if (formPertanyaan) {
        formPertanyaan.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nama = document.getElementById('nama').value;
            const email = document.getElementById('email').value;
            
            // Simulasi pengiriman
            formPertanyaan.reset();
            
            // Tampilkan toast Bootstrap
            showBootstrapToast(`Terima kasih ${nama}! Pertanyaan Anda telah dikirim. Kami akan membalas ke ${email} dalam 1-2 hari kerja.`);
        });
    }
    
    // Animasi counter statistik
    function animateCounter() {
        const counters = document.querySelectorAll('.stat-number');
        const speed = 200;
        
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-count');
            const count = +counter.innerText;
            
            if (count < target) {
                counter.innerText = Math.ceil(count + target / speed);
                setTimeout(() => animateCounter(), 10);
            } else {
                counter.innerText = target;
            }
        });
    }
    
    // Animasi saat scroll
    function animateOnScroll() {
        const statSection = document.querySelector('.stats-container');
        if (statSection) {
            const statPosition = statSection.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (statPosition < screenPosition) {
                animateCounter();
            }
        }
    }
    
    // Inisialisasi animasi
    setTimeout(() => {
        animateOnScroll();
    }, 300);
    
    // Event listener untuk scroll
    window.addEventListener('scroll', animateOnScroll);
    
    // Modal functions
    function showJoinModal() {
        const modalHTML = `
            <div class="modal fade" id="joinModal" tabindex="-1">
                <div class="modal-dialog modal-dialog-centered">
                    <div class="modal-content">
                        <div class="modal-header border-0">
                            <h5 class="modal-title fw-bold">Gabung PMR BD2</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <h6 class="fw-bold text-danger mb-3">Syarat Pendaftaran:</h6>
                            <ul class="mb-4">
                                <li class="mb-2">Siswa aktif SMP Bina Dharma 2 Bandung (kelas 7 atau 8)</li>
                                <li class="mb-2">Memiliki minat dalam kegiatan sosial dan kemanusiaan</li>
                                <li class="mb-2">Mendapat izin dari orang tua/wali</li>
                                <li>Bersedia mengikuti seluruh rangkaian pelatihan</li>
                            </ul>
                            
                            <h6 class="fw-bold text-danger mb-3">Proses Pendaftaran:</h6>
                            <ol class="mb-4">
                                <li class="mb-2">Ambil formulir di ruang PMR (Gedung Serbaguna lantai 2)</li>
                                <li class="mb-2">Isi formulir dan lengkapi berkas</li>
                                <li class="mb-2">Serahkan ke pembina PMR setiap hari Senin-Jumat pukul 12.00-13.00</li>
                                <li>Ikuti tes wawancara singkat</li>
                            </ol>
                            
                            <div class="alert alert-info">
                                <i class="bi bi-info-circle me-2"></i>
                                <strong>Informasi lebih lanjut:</strong> Hubungi Pembina PMR: Bu Sari (0812-3456-7890) atau melalui email pmr.binadharma2@sch.id
                            </div>
                        </div>
                        <div class="modal-footer border-0">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Tutup</button>
                            <a href="#kontak" class="btn btn-danger" data-bs-dismiss="modal">Hubungi Kami</a>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Remove existing modal if any
        const existingModal = document.getElementById('joinModal');
        if (existingModal) {
            existingModal.remove();
        }
        
        // Add modal to body
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        // Show modal using Bootstrap
        const modal = new bootstrap.Modal(document.getElementById('joinModal'));
        modal.show();
    }
    
    function showScheduleModal() {
        const modalHTML = `
            <div class="modal fade" id="scheduleModal" tabindex="-1">
                <div class="modal-dialog modal-dialog-centered">
                    <div class="modal-content">
                        <div class="modal-header border-0">
                            <h5 class="modal-title fw-bold">Kalender Kegiatan PMR BD2</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <div class="table-responsive">
                                <table class="table table-hover">
                                    <thead>
                                        <tr class="table-danger">
                                            <th>Bulan</th>
                                            <th>Kegiatan</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr><td>Januari</td><td>Orientasi Anggota Baru</td></tr>
                                        <tr><td>Februari</td><td>Pelatihan Pertolongan Pertama</td></tr>
                                        <tr><td>Maret</td><td>Donor Darah Sekolah</td></tr>
                                        <tr><td>April</td><td>Kunjungan Panti Asuhan</td></tr>
                                        <tr><td>Mei</td><td>Lomba Kesehatan antar Kelas</td></tr>
                                        <tr><td>Juni</td><td>Pelatihan BLS (Basic Life Support)</td></tr>
                                        <tr><td>Juli</td><td>Liburan - Persiapan Kegiatan</td></tr>
                                        <tr><td>Agustus</td><td>Bakti Sosial Masyarakat</td></tr>
                                        <tr><td>September</td><td>Seminar Kesehatan Remaja</td></tr>
                                        <tr><td>Oktober</td><td>Simulasi Bencana Alam</td></tr>
                                        <tr><td>November</td><td>Pelatihan Lanjutan</td></tr>
                                        <tr><td>Desember</td><td>Acara Akhir Tahun & Penghargaan</td></tr>
                                    </tbody>
                                </table>
                            </div>
                            <div class="alert alert-warning mt-3">
                                <i class="bi bi-instagram me-2"></i>
                                Ikuti Instagram <strong>@pmr_bd2</strong> untuk update jadwal detail!
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Remove existing modal if any
        const existingModal = document.getElementById('scheduleModal');
        if (existingModal) {
            existingModal.remove();
        }
        
        // Add modal to body
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        // Show modal using Bootstrap
        const modal = new bootstrap.Modal(document.getElementById('scheduleModal'));
        modal.show();
    }
    
    function showAwardDetail(title, category) {
        const modalHTML = `
            <div class="modal fade" id="awardDetailModal" tabindex="-1">
                <div class="modal-dialog modal-dialog-centered">
                    <div class="modal-content">
                        <div class="modal-header border-0">
                            <h5 class="modal-title fw-bold">Detail Penghargaan</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <h6 class="text-danger mb-2">${title}</h6>
                            <span class="badge bg-danger mb-3">${category}</span>
                            
                            <p>Detail lengkap tentang penghargaan ini akan ditampilkan di sini. Informasi mencakup:</p>
                            <ul>
                                <li>Deskripsi lengkap prestasi</li>
                                <li>Kriteria penilaian</li>
                                <li>Proses kompetisi</li>
                                <li>Dokumentasi kegiatan</li>
                                <li>Dampak terhadap sekolah dan masyarakat</li>
                            </ul>
                            
                            <div class="row mt-4">
                                <div class="col-6">
                                    <div class="text-center p-3 bg-light rounded">
                                        <i class="bi bi-calendar-date text-danger fs-4 d-block mb-2"></i>
                                        <small class="d-block">Tanggal</small>
                                        <strong>Desember 2023</strong>
                                    </div>
                                </div>
                                <div class="col-6">
                                    <div class="text-center p-3 bg-light rounded">
                                        <i class="bi bi-geo-alt text-danger fs-4 d-block mb-2"></i>
                                        <small class="d-block">Lokasi</small>
                                        <strong>Jakarta</strong>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Remove existing modal if any
        const existingModal = document.getElementById('awardDetailModal');
        if (existingModal) {
            existingModal.remove();
        }
        
        // Add modal to body
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        // Show modal using Bootstrap
        const modal = new bootstrap.Modal(document.getElementById('awardDetailModal'));
        modal.show();
    }
    
    function showShareOptions(title) {
        const modalHTML = `
            <div class="modal fade" id="shareModal" tabindex="-1">
                <div class="modal-dialog modal-dialog-centered">
                    <div class="modal-content">
                        <div class="modal-header border-0">
                            <h5 class="modal-title fw-bold">Bagikan Penghargaan</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <p class="mb-4">Bagikan prestasi "${title}" melalui:</p>
                            
                            <div class="row g-3 text-center">
                                <div class="col-4">
                                    <button class="btn btn-outline-primary w-100 rounded-pill py-2">
                                        <i class="bi bi-facebook me-2"></i>Facebook
                                    </button>
                                </div>
                                <div class="col-4">
                                    <button class="btn btn-outline-info w-100 rounded-pill py-2">
                                        <i class="bi bi-twitter me-2"></i>Twitter
                                    </button>
                                </div>
                                <div class="col-4">
                                    <button class="btn btn-outline-danger w-100 rounded-pill py-2">
                                        <i class="bi bi-instagram me-2"></i>Instagram
                                    </button>
                                </div>
                                <div class="col-6">
                                    <button class="btn btn-outline-success w-100 rounded-pill py-2">
                                        <i class="bi bi-whatsapp me-2"></i>WhatsApp
                                    </button>
                                </div>
                                <div class="col-6">
                                    <button class="btn btn-outline-secondary w-100 rounded-pill py-2" onclick="copyToClipboard()">
                                        <i class="bi bi-link-45deg me-2"></i>Copy Link
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Remove existing modal if any
        const existingModal = document.getElementById('shareModal');
        if (existingModal) {
            existingModal.remove();
        }
        
        // Add modal to body
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        // Show modal using Bootstrap
        const modal = new bootstrap.Modal(document.getElementById('shareModal'));
        modal.show();
    }
    
    function showBootstrapToast(message) {
        const toastHTML = `
            <div class="toast-container position-fixed bottom-0 end-0 p-3">
                <div id="liveToast" class="toast" role="alert">
                    <div class="toast-header">
                        <i class="bi bi-check-circle-fill text-success me-2"></i>
                        <strong class="me-auto">Berhasil!</strong>
                        <button type="button" class="btn-close" data-bs-dismiss="toast"></button>
                    </div>
                    <div class="toast-body">
                        ${message}
                    </div>
                </div>
            </div>
        `;
        
        // Remove existing toast if any
        const existingToast = document.querySelector('.toast-container');
        if (existingToast) {
            existingToast.remove();
        }
        
        // Add toast to body
        document.body.insertAdjacentHTML('beforeend', toastHTML);
        
        // Show toast using Bootstrap
        const toastEl = document.getElementById('liveToast');
        const toast = new bootstrap.Toast(toastEl);
        toast.show();
        
        // Remove toast after 5 seconds
        setTimeout(() => {
            if (toastEl) {
                const bsToast = bootstrap.Toast.getInstance(toastEl);
                if (bsToast) {
                    bsToast.hide();
                }
            }
        }, 5000);
    }
    
    // Function to copy to clipboard
    window.copyToClipboard = function() {
        const text = window.location.href + "#penghargaan";
        navigator.clipboard.writeText(text).then(() => {
            showBootstrapToast("Link berhasil disalin ke clipboard!");
            
            // Close share modal
            const modal = bootstrap.Modal.getInstance(document.getElementById('shareModal'));
            if (modal) {
                modal.hide();
            }
        });
    };
});