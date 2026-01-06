document.getElementById('whatsappForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Ganti nomor ini dengan nomor WhatsApp bisnis Anda (awali dengan 62)
    const nomorWA = "628123456789";
    
    const nama = document.getElementById('nama').value;
    const alamat = document.getElementById('alamat').value;
    const layanan = document.getElementById('layanan').value;
    
    const pesan = `Halo FreshClean Laundry, saya ingin booking jemputan:%0A%0A` +
                  `*Nama:* ${nama}%0A` +
                  `*Alamat:* ${alamat}%0A` +
                  `*Layanan:* ${layanan}%0A%0A` +
                  `Mohon segera dikonfirmasi ya, terima kasih!`;
    
    const url = `https://wa.me/${nomorWA}?text=${pesan}`;
    
    window.open(url, '_blank');
});

function hitungTotal() {
    const hargaLayanan = document.getElementById('calcLayanan').value;
    const jumlah = document.getElementById('jumlah').value;
    
    const total = hargaLayanan * jumlah;
    
    // Format mata uang Rupiah
    const formatter = new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    });

    document.getElementById('totalHarga').innerText = formatter.format(total);
}

// Update fungsi kirim WhatsApp dari kode sebelumnya
document.getElementById('whatsappForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nomorWA = "628123456789"; // Ganti nomor Anda
    const nama = document.getElementById('nama').value;
    const alamat = document.getElementById('alamat').value;
    const layananElement = document.getElementById('calcLayanan');
    const layananNama = layananElement.options[layananElement.selectedIndex].text;
    const total = document.getElementById('totalHarga').innerText;
    
    const pesan = `Halo FreshClean Laundry, saya mau booking penjemputan:%0A%0A` +
                  `*Nama:* ${nama}%0A` +
                  `*Alamat:* ${alamat}%0A` +
                  `*Layanan:* ${layananNama}%0A` +
                  `*Estimasi Total:* ${total}%0A%0A` +
                  `Mohon segera diproses!`;
    
    window.open(`https://wa.me/${nomorWA}?text=${pesan}`, '_blank');
});

document.getElementById('commentForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Ambil Data
    const nama = document.getElementById('reviewerName').value;
    const rating = document.getElementById('reviewerRating').value;
    const teks = document.getElementById('reviewerText').value;
    
    // Buat Bintang (Emoji)
    let bintang = '';
    for(let i=0; i < rating; i++) {
        bintang += '⭐';
    }

    // Buat Elemen Ulasan Baru
    const container = document.getElementById('ulasanContainer');
    const ulasanBaru = document.createElement('div');
    ulasanBaru.className = 'ulasan-card';
    
    ulasanBaru.innerHTML = `
        <div class="stars">${bintang}</div>
        <p>"${teks}"</p>
        <strong>- ${nama}</strong>
    `;

    // Tambahkan ke Container (di urutan paling atas)
    container.prepend(ulasanBaru);

    // Reset Form
    alert('Terima kasih atas ulasan Anda!');
    document.getElementById('commentForm').reset();
});