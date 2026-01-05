// ===================== DATA BUDAYA & EVENT =====================
// Data tempat budaya (cultureData) dan event budaya (eventData) dalam bentuk array objek

const cultureData = [
  {
    img: "https://i0.wp.com/labirutour.com/wp-content/uploads/2024/02/jcr_content.jpeg?resize=1120%2C630&ssl=1",
    title: "Werdhi Budaya Art Center Park",
    description: "Located on Nusa Indah street, Denpasar, this cultural complex is a hub for Balinese art and performances. It features museums, event halls, and hosts major festivals like the Bali Arts Festival. Open weekdays and weekends with extended hours during Bali Arts Festival, it showcases local crafts such as carvings, paintings, batik, and silverware at affordable prices."
  },
  {
    img: "https://i0.wp.com/labirutour.com/wp-content/uploads/2024/02/DJI_0943_1200.jpg?resize=1120%2C747&ssl=1",
    title: "Tanah Lot Temple",
    description: "Perched on a large rock by the sea, Tanah Lot is one of Bali's most iconic temples, known for its dramatic sunset views. Built in the 15th century by a Javanese priest, it's a sacred site honoring sea gods and appears to float during high tide"
  },
  {
    img: "https://i0.wp.com/labirutour.com/wp-content/uploads/2024/02/Besakih_Bali_Indonesia_Pura-Besakih-02-scaled.jpg?resize=1120%2C747&ssl=1",
    title: "Besakih Temple",
    description: "Known as the “Mother Temple” of Bali, Besakih stands majestically on the slopes of Mount Agung. The largest Hindu temple on the island, it features over 20 separate temples and is a central place of worship for Balinese Hindus."
  },
  {
    img: "https://i0.wp.com/labirutour.com/wp-content/uploads/2024/02/GettyImages-932417730.webp?resize=1120%2C630&ssl=1",
    title: "Tirta Empul Temple",
    description: "Famous for its sacred spring, Tirta Empul is a purification site where visitors can take part in melukat, a traditional cleansing ritual. Built in 962 AD, the temple enforces respectful dress codes and spiritual customs."
  },
  {
    img: "https://i0.wp.com/labirutour.com/wp-content/uploads/2024/02/bali-uluwatu-temple-goibibo-1.jpg?resize=1120%2C839&ssl=1",
    title: "Uluwatu Temple",
    description: "Located on a cliff with panoramic ocean views, Uluwatu Temple is a spiritual and scenic destination in South Bali. Aside from its religious significance, it hosts cultural performances and features nearby local craft markets."
  },
  {
    img: "https://i0.wp.com/labirutour.com/wp-content/uploads/2024/02/templo.jpg?w=826&ssl=1",
    title: "Kerta Gosa",
    description: "A historical court pavilion from the 18th century, famous for its ceiling paintings depicting Hindu epics like the Ramayana and Mahabharata. Surrounded by gardens and ponds, Kerta Gosa offers both cultural insight and serene beauty."
  }
];

const eventData = [{
  img: "https://menyali-buleleng.desa.id/assets/files/artikel/sedang_1557709694mebanten.jpg",
  title: "Soma Ribek",
  description: "Soma Ribek is a Balinese festival celebrated as a form of appreciation for food and is held once every 210 days. The beginning of the Soma Ribek festival is marked by the local community ceasing all activities related to grinding, pounding, or selling rice.The festival aims to raise awareness about the importance of rice and rice-based products in sustaining life."
},
{
  img: "https://cdn1-production-images-kly.akamaized.net/G05loSTAh9DyKalpKYrQCWblC_I=/1200x900/smart/filters:quality(75):strip_icc():format(webp)/kly-media-production/medias/2257863/original/000684100_1529805030-20180624-Jokowi-di-Bali-FRR2.jpg",
  title: "Festival Ogoh-Ogoh",
  description: "Ogoh-ogoh are symbolic statues representing evil spirits, paraded on the eve of Nyepi Day, which usually falls in March. With their large size and eye-catching decorations, they draw the attention of both locals and tourists. The tradition ends with the burning of the effigies, symbolizing the triumph of good over evil. Beyond its religious meaning, this festival also serves as a platform for youth creativity."
},
{
  img: "https://www.guliangkangin.or.id/desa/upload/artikel/sedang_1553072479_purnama-x.jpg",
  title: "Purnama Kadesa",
  description: "Purnama Kedasa is a Balinese festival celebrated during the full moon, considered a sacred day when it is believed that God descends to earth to bless the people. Locals prepare offerings of fresh food, fruits, and colorful flowers, and perform purification rituals such as bathing in holy water and burning incense to ward off evil spirits."
},
{
  img: "https://omnispace.blob.core.windows.net/strapi-prod/2024-07-09/03_Pesta_Kesenian_Bali_2024_Bikin_Liburan_Makin_Artsy_Medium_3_d73f53f617.png",
  title: "The Bali Arts Festival",
  description: "The Bali Arts Festival is an annual event organized by the Provincial Government of Bali since 1979, serving as a platform to preserve and promote Balinese art and culture. Held for a full month, the festival features captivating art parades, dance performances, theater, carnivals, and various art competitions that attract both locals and tourists."
},
{
  img: "https://awsimages.detik.net.id/community/media/visual/2024/05/13/ubud-writers-and-readers-festival-2023.jpeg?w=1200",
  title: "Ubud Festival Writer",
  description: "Ubud is Bali's cultural hub and host of the Ubud Writers & Readers Festival, an international event featuring writers from around the world. The festival offers a valuable space for literature lovers to join discussions with authors and intellectuals."
},
{
  img: "https://lovebali.baliprov.go.id/storage/events/img-169016411264bddb9040a5f.jpg",
  title: "Sanur Village Festival",
  description: "Held annually in August, the Sanur Village Festival features events such as food fairs, art exhibitions, sports, and the popular International Sanur Kite Festival. It also promotes environmental actions like coral planting and beach clean-ups. Organized by the Sanur Development Foundation, similar festivals are also held in areas like Kuta and Buleleng."
},
{
  img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0oehCfrFlpAPdDecz90Ntuw0x_uLIEoazKg&s",
  title: "Tumpek Uduh",
  description: "Tumpek Uduh is a festival of gratitude for nature and harvests. Balinese people honor trees and plants, especially the coconut tree, which plays a vital role in their economy."
},
{
  img: "https://thumb.viva.id/vivabali/665x374/2025/05/16/6826f970b78eb-festival-layang-layang-bali-di-senja-hari_bali.jpg",
  title: "Kite Festival",
  description: "The Kite Festival is held at Mertasari Beach from July to October, aiming to preserve kite art and promote tourism. Participants from around the world showcase kites in various shapes, including animals and wayang figures, as offerings to the god Rare Angon."
},
{
  img: "https://www.viceroybali.com/wp-content/uploads/2025/04/Galungan-and-Kuningan-in-Bali-1-e1744603829366.png",
  title: "Galungan",
  description: "Galungan is one of Bali's most important festivals, held to honor the Creator and ancestral spirits. It is believed that ancestors descend to earth during this time, and people offer prayers and offerings. The celebration ends with yellow rice offerings as a farewell gesture before the spirits return to their realm."
},
{
  img: "https://peradahsulsel.or.id/wp-content/uploads/2022/09/Tumpek-Landep-Mengasah-Generasi-Landep.jpg",
  title: "Tumpek Landep",
  description: "Tumpek Landep is a ceremony honoring metal objects such as kris, vehicles, and electronics. Beyond gratitude, it serves as a time for artists to seek inspiration. Key rituals include purification and paying respect to ancestral spirits and the departed."
}]

// ===================== MENAMPILKAN TEMPAT BUDAYA SECARA DINAMIS =====================
// mengambil elemen section untuk highlight budaya
const section = document.querySelector('.culture-highlights');

// Menampilkan seluruh data budaya satu per satu menggunakan perulangan
for (let i = 0; i < cultureData.length; i++) {
  const item = cultureData[i];

  // Membuat elemen artikel sebagai wadah utama tiap budaya
  const article = document.createElement('article');
  const figure = document.createElement('figure');

  // Membuat gambar dan menambahkan class serta atribut src dan alt
  const img = document.createElement('img');
  img.classList.add('i-culture');
  img.src = item.img;
  img.alt = item.title;

  // Membuat keterangan gambar (judul dan deskripsi budaya)
  const figcaption = document.createElement('figcaption');
  const dl = document.createElement('dl');
  const dt = document.createElement('dt'); // Judul budaya
  dt.textContent = item.title;
  const dd = document.createElement('dd'); // Deskripsi budaya
  dd.textContent = item.description;

  // Menyusun struktur HTML: dt & dd → dl → figcaption → figure → article
  dl.appendChild(dt);
  dl.appendChild(dd);
  figcaption.appendChild(dl);
  figure.appendChild(img);
  figure.appendChild(figcaption);
  article.appendChild(figure);

  // Memasukkan artikel ke dalam section utama di halaman
  section.appendChild(article);
}


// ===================== SLIDER EVENT BUDAYA =====================
// Mengambil elemen kontainer slider dan tombol navigasi
const eventContainer = document.querySelector('.event-slide-container');
const dotsContainer = document.querySelector('.dots-container');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

// Index event yang sedang ditampilkan
let currentIndex = 0;

// ===================== FUNGSI MENAMPILKAN EVENT SESUAI INDEX =====================
function showEvent(index) {
  // Menghapus semua konten sebelumnya di dalam slider
  while (eventContainer.firstChild) {
    eventContainer.removeChild(eventContainer.firstChild);
  }

  // Menampilkan satu event berdasarkan index
  const event = eventData[index];
  const slide = document.createElement('div');
  slide.classList.add('event-slide');

  const img = document.createElement('img');
  img.src = event.img;
  img.alt = event.title;

  // Membuat teks untuk judul dan deskripsi event
  const textDiv = document.createElement('div');
  textDiv.classList.add('event-text');

  const title = document.createElement('h3');
  title.textContent = event.title;

  const desc = document.createElement('p');
  desc.textContent = event.description;

  // Menyusun struktur HTML untuk slider event
  textDiv.appendChild(title);
  textDiv.appendChild(desc);
  slide.appendChild(img);
  slide.appendChild(textDiv);
  eventContainer.appendChild(slide);

  // Mengatur indikator dot aktif sesuai index event
  const dots = document.querySelectorAll('.dot');
  dots.forEach(dot => dot.classList.remove('active'));
  if (dots[index]) dots[index].classList.add('active');
}

// ===================== FUNGSI MEMBUAT DOT NAVIGASI SLIDER =====================
function createDots() {
  // Menghapus semua dot sebelumnya
  while (dotsContainer.firstChild) {
    dotsContainer.removeChild(dotsContainer.firstChild);
  }

  // Membuat dot untuk setiap event
  eventData.forEach((_, i) => {
    const dot = document.createElement('span');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('active');

    // Saat dot diklik, tampilkan event sesuai index
    dot.addEventListener('click', () => {
      currentIndex = i;
      showEvent(currentIndex);
    });

    dotsContainer.appendChild(dot);
  });
}

// ===================== EVENT LISTENER UNTUK TOMBOL SLIDER =====================
// Tombol prev (sebelumnya)
prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + eventData.length) % eventData.length;
  showEvent(currentIndex);
});

// Tombol next (berikutnya)
nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % eventData.length;
  showEvent(currentIndex);
});


// ===================== INISIALISASI SLIDER SAAT PERTAMA KALI =====================
// Membuat dot navigasi saat halaman dimuat
createDots();

// Menampilkan event pertama secara default
showEvent(currentIndex);