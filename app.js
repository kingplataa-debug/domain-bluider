document.addEventListener('DOMContentLoaded', () => {
    const subdomainInput = document.getElementById('subdomainName');
    const previewSpan = document.getElementById('previewSubdomain');
    const createButton = document.getElementById('createButton');
    const addZoneButton = document.getElementById('addZoneButton');
    const dnsTableBody = document.querySelector('#dnsTable tbody');

    // 1. Fungsi Pratinjau Subdomain Real-time
    subdomainInput.addEventListener('input', (e) => {
        const input = e.target.value.trim().toLowerCase();
        // Hanya izinkan huruf, angka, dan hyphen
        const safeInput = input.replace(/[^a-z0-9-]/g, ''); 
        
        previewSpan.textContent = safeInput || '...';
    });

    // 2. Placeholder untuk Fungsi Pembuatan Subdomain
    createButton.addEventListener('click', () => {
        const subdomain = previewSpan.textContent;
        if (subdomain && subdomain !== '...') {
            alert(`⏳ Memproses pembuatan Subdomain: ${subdomain}.exampledomainutama.com\n\n[CATATAN]: Di sini Anda perlu memanggil API hosting/DNS Anda (mis. Cloudflare API) untuk membuat A/CNAME record.`);
            // Di sini kode *backend* akan melakukan HTTP request ke API DNS
        } else {
            alert('❌ Harap masukkan nama subdomain yang valid.');
        }
    });

    // 3. Placeholder untuk Fungsi Penambahan Zone API (DNS Record)
    addZoneButton.addEventListener('click', () => {
        const type = document.getElementById('recordType').value;
        const value = document.getElementById('recordValue').value.trim();
        const subdomain = previewSpan.textContent;

        if (!subdomain || subdomain === '...') {
            alert('❌ Pilih atau buat subdomain terlebih dahulu.');
            return;
        }

        if (value) {
            // Placeholder: Tambahkan baris baru ke tabel
            const newRow = dnsTableBody.insertRow();
            
            // Kolom Tipe
            let cell1 = newRow.insertCell(0);
            cell1.textContent = type;
            
            // Kolom Nama (Subdomain)
            let cell2 = newRow.insertCell(1);
            cell2.textContent = subdomain;
            cell2.classList.add('neon-text-yellow');
            
            // Kolom Nilai
            let cell3 = newRow.insertCell(2);
            cell3.textContent = value;
            cell3.classList.add('neon-text-green');

            // Notifikasi (seharusnya memanggil API DNS)
            alert(`✅ Record ${type} berhasil ditambahkan secara lokal untuk ${subdomain}!`);
            
            // Di sini kode *backend* akan melakukan HTTP request untuk menambahkan DNS record ke Zone API
            document.getElementById('recordValue').value = ''; // Kosongkan input
        } else {
            alert('❌ Nilai record tidak boleh kosong.');
        }
    });

    // Inisialisasi: Pastikan preview terisi
    previewSpan.textContent = '...'; 
});
