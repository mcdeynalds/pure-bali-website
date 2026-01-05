// Menunggu seluruh dokumen HTML selesai dimuat sebelum menjalankan kode
document.addEventListener('DOMContentLoaded', () => {

  // ===================== ISI DROPDOWN KECAMATAN =====================
  // mengambil elemen <select> untuk kecamatan
  const districtSelect = document.getElementById('district');

  // Daftar kecamatan yang akan ditampilkan di dropdown
  const districts = [
    "Kuta", "Ubud", "West Denpasar", "East Denpasar", "Singaraja", "Gianyar", "Bangli", "Tabanan", "Karangasem"
  ];

  // menambahkan setiap kecamatan sebagai <option> ke dropdown
  districts.forEach(d => {
    const option = document.createElement('option');
    option.value = d;
    option.textContent = d;
    districtSelect.appendChild(option);
  });

  // ===================== SUBMIT FORM FEEDBACK =====================
  // mengambil elemen form feedback
  const form = document.getElementById('feedback-form');
  form.addEventListener('submit', function(event) {

    // mencegah reload halaman
    event.preventDefault();
    alert('Thank you for your feedback!');

    // mereset form ke kondisi awal
    form.reset();
  });
});
