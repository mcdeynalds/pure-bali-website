// ===================== VARIABEL GLOBAL =====================
// Menyimpan semua data destinasi dari API
let allDestinations = [];

// Halaman saat ini (untuk pagination)
let currentPage = 0;

// Jumlah destinasi per halaman
const itemsPerPage = 8;

// ===================== FUNGSI MEMBUAT KARTU DESTINASI =====================
// Membuat elemen kartu destinasi untuk setiap data destinasi
function createCard(dest) {
    const card = document.createElement("div");
    card.className = "destination-card";

    const img = document.createElement("img");
    img.className = "destination-image";
    img.src = dest.image_url;
    img.alt = dest.name;

    const body = document.createElement("div");
    body.className = "destination-body";

    const name = document.createElement("div");
    name.className = "destination-name";
    name.textContent = dest.name;

    const location = document.createElement("div");
    location.className = "destination-location";
    location.textContent = dest.location;

    body.appendChild(name);
    body.appendChild(location);
    card.appendChild(img);
    card.appendChild(body);

    // Event klik untuk membuka modal detail destinasi
    card.addEventListener("click", () => {
        openModal(dest);
    });

    return card;
}

// ===================== FUNGSI MODAL DETAIL DESTINASI =====================
// Menampilkan modal detail destinasi saat kartu diklik
function openModal(dest) {
    const modal = document.getElementById("destinationModal");
    const modalImage = document.getElementById("modalImage");
    const modalName = document.getElementById("modalName");
    const modalLocation = document.getElementById("modalLocation");
    const modalDescription = document.getElementById("modalDescription");
    const modalLink = document.getElementById("modalDetailLink");

    modalImage.src = dest.image_url;
    modalName.textContent = dest.name;
    modalLocation.textContent = dest.location;
    modalDescription.textContent = dest.description;

    //  klik dua kali pada tombol "Visit Destination"
    let clickCount = 0;
    modalLink.textContent = "Visit Destination";
    modalLink.onclick = () => {
        clickCount++;
        if (clickCount === 1) {
            modalLink.textContent = "Click once more to confirm";
            setTimeout(() => {
                clickCount = 0;
                modalLink.textContent = "Visit Destination";
            }, 2000);
        } else if (clickCount === 2) {
            window.open(`https://my-vacation.vercel.app/destinations/${dest.slug}`, "_blank");
        }
    };

    modal.classList.remove("hidden");
}

// ===================== RENDER KARTU DESTINASI & PAGINATION =====================
// Menampilkan daftar destinasi sesuai halaman yang aktif
function renderDestinations() {
    const container = document.getElementById("destinationsList");

    // menghapus semua konten sebelumnya
    while (container.firstChild) {
        container.removeChild(container.firstChild);
    }

    // menghitung indeks awal dan akhir untuk pagination
    const start = currentPage * itemsPerPage;
    const end = start + itemsPerPage;
    const toDisplay = allDestinations.slice(start, end);

    // menampilkan kartu destinasi
    toDisplay.forEach(dest => {
        const card = createCard(dest);
        container.appendChild(card);
    });

    // mengatur status tombol prev/next
    const prevBtn = document.getElementById("prevPage");
    const nextBtn = document.getElementById("nextPage");

    prevBtn.disabled = currentPage === 0;
    nextBtn.disabled = end >= allDestinations.length;
}

// ===================== LOAD DATA DESTINASI DARI API =====================
// Mengambil data destinasi dari API dan menampilkan ke halaman
function loadDestinations() {
    fetch(baseApiUrl + "island?id=2")
        .then((response) => response.json())
        .then((data) => {
            // menambahkan gambar background jika ada destinasi dengan id 3
            const destinationId3 = data.destinations.find(dest => dest.id === 3);
            if (destinationId3) {
                const img = document.createElement("img");
                img.src = destinationId3.image_url;
                img.alt = destinationId3.name;
                img.classList.add("sd-background");

                document.querySelector(".sd-header").appendChild(img);
            }

            // menyimpan semua destinasi ke variabel global
            allDestinations = data.destinations;

            renderDestinations();
        })
        .catch((error) => {
            console.error("Gagal mengambil data destinasi:", error);
        });
}

// ===================== EVENT LISTENER DOM =====================
// Menunggu seluruh dokumen dimuat sebelum menjalankan kode
document.addEventListener("DOMContentLoaded", () => {
    // icon prev page
    document.getElementById("prevPage").addEventListener("click", () => {
        if (currentPage > 0) {
            currentPage--;
            renderDestinations();
        }
    });

    // icon next page
    document.getElementById("nextPage").addEventListener("click", () => {
        const maxPage = Math.ceil(allDestinations.length / itemsPerPage) - 1;
        if (currentPage < maxPage) {
            currentPage++;
            renderDestinations();
        }
    });

    // icon close modal
    document.getElementById("modalClose").addEventListener("click", () => {
        document.getElementById("destinationModal").classList.add("hidden");
    });

    loadDestinations();
});