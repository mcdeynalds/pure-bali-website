// ========================= DATA DETAILS ==========================
// Array of object berisi info penting tentang Bali (section-details)
const detailsData = [
	{
		title: "When Is the Best Time to Visit Bali?",
		content:
			"May, June, and September are among the best months to visit Bali. In general, the best time to explore Bali is during the dry season, which runs from April to October.During these months, the weather is sunnier and drier, with minimal chance of rainfall — making it ideal for travel and outdoor experiences",
	},
	{
		title: "How Much Does a Trip to Bali Cost?",
		content:
			"Bali is a destination known for its flexibility — whether you're a budget-conscious traveler or seeking luxurious indulgence, Bali offers experiences for every type of visitor. For backpackers, Bali remains highly affordable. Basic accommodation such as hostels or homestays ranges from IDR 160,000 to 500,000 per night. Local meals at warungs and food stalls cost around IDR 30,000-80,000 per portion. Scooter rentals are widely available for approximately IDR 80,000 to 160,000 per day.Mid-range travelers can expect more comfort and variety. Boutique hotels and 3- to 4-star accommodations are typically priced between IDR 800,000 and 2.4 million per night. Meals at mid-range restaurants cost around IDR 100,000-300,000. Scooter or car rentals with a driver range from IDR 300,000 to 800,000 per day, depending on the route and service.Luxury travelers, on the other hand, can enjoy Bali's premium side. Stays at high-end villas or resorts start at IDR 3.2 million per night, often with private pools and ocean views. Fine dining experiences may range from IDR 500,000 to 800,000 per meal. For transport, luxury car rentals with private drivers start from IDR 1.5 million to over 3 million per day, depending on the brand and package.It's worth noting that imported wines and spirits in Bali are significantly more expensive than in many other countries due to additional taxes. A cocktail at an upscale bar usually costs between IDR 150,000 and 200,000.Regardless of your budget, Bali provides unforgettable experiences — from budget adventures to five-star escapes.",
	},
	{
		title: "What Are the Top 5 Places to Visit or Things to Do in Bali?",
		content:
			"Bali is home to countless captivating destinations and unforgettable experiences. While it's difficult to choose just a few, here are five exceptional highlights we highly recommend for any traveler visiting the Island of the Gods.  Start your journey at the cliffside Uluwatu Temple, where the dramatic ocean views become even more enchanting at sunset. Don't miss the traditional Kecak fire dance performed against a backdrop of golden skies, followed by a romantic seafood dinner on the sands of Jimbaran Beach. For a deeper cultural immersion, take a full-day tour to Jatiluwih's UNESCO-listed rice terraces, stopping by spiritual sites such as Tirta Empul Temple or Goa Gajah (the Elephant Cave). In the evening, enjoy a captivating Balinese dance performance in Ubud, paired with a cozy dinner at one of the area's beautiful restaurants. Experience Bali's vibrant coastal lifestyle at the iconic beach clubs of Canggu, like FINNS Beach Club or La Brisa, or explore the luxurious beachfront escapes of Uluwatu — perfect for those seeking a laid-back yet elegant tropical ambiance. For something more hands-on, visit the artistic villages of Mas or Celuk, where local artisans open their galleries to visitors. Some offer intimate workshops, allowing you to create your own jewelry or woodcrafts, a meaningful souvenir you can take home. Finally, venture into Bali's highlands with a hike up Mount Batur to catch a breathtaking sunrise. If trekking isn't for you, consider joining an electric bike tour through scenic rural villages and volcanic landscapes for a more relaxed exploration. Of course, this is only the beginning. Bali offers a wide range of activities, from scuba diving, canyoning, white water rafting, and golf, to spiritual temple visits, wildlife encounters , and much more. Your journey can be as adventurous or serene as you wish — Bali has it all.",
	},
	{
		title: "Suggested Itinerary for First-Time Visitors to Bali",
		content:
			"For your first visit to Bali, consider beginning your journey with a few relaxing days in Sanur, Jimbaran, or Nusa Dua — areas conveniently located near the airport and known for their calm beaches and tranquil atmosphere. Next, venture inland to Ubud, Kintamani, or Bedugul to immerse yourself in Bali's cultural heart. Here you'll discover lush landscapes, serene temples, scenic trekking routes, and opportunities for adventure and wellness experiences such as yoga retreats and nature exploration. For a more off-the-grid island escape, take a short boat ride to Nusa Lembongan, Ceningan, or Penida. These islands offer a glimpse of what Bali felt like 30 years ago — peaceful, unspoiled, and raw in beauty. They're also incredible diving destinations, perfect for underwater explorers. End your trip on a livelier note with vibrant nightlife, sunset views, and shopping in Kuta, Legian, Seminyak, or Canggu, where modern lifestyle meets beachside charm.",
	}
];

// ========================== DATA DISCOVERY =====================
// Array of object untuk section-discovery, berisi info singkat dan gambar untuk tiap fitur utama
const discoveryData = [
	{
		title: "DESTINATIONS",
		imgSrc: "assets/d-destinations.jpg",
		imgAlt: "destinations pict",
		link: "html/destinations.html",
		description: "Explore destinations you've never discovered before.",
	},
	{
		title: "CULTURE",
		imgSrc: "assets/d-culture.jpg",
		imgAlt: "culture pict",
		link: "html/culture-event.html",
		description:
			"From mesmerizing dances to sacred rituals feel the essence of culture.",
	},
	{
		title: "EVENT",
		imgSrc: "assets/d-event.jpg",
		imgAlt: "event pict",
		link: "html/culture-event.html",
		description: "Join the festivities and experience unforgettable moments.",
	}
];

// ===================== HEADER SECTION =====================
// Fungsi untuk membuat header utama halaman (gambar, judul, btn)
function sectionHeader() {
	const sectionHeader = document.querySelector(".section-header");

	// Membuat background header
	const shBackground = document.createElement("div");
	shBackground.className = "sh-background";

	const bgImg = document.createElement("img");
	bgImg.src = "assets/header1.jpg";
	bgImg.alt = "background-header";
	bgImg.className = "background-header";
	shBackground.appendChild(bgImg);

	// Membuat konten utama header (judul, deskripsi, tombol)
	const shInner = document.createElement("div");
	shInner.className = "sh-inner";

	const heading = document.createElement("h3");
	heading.textContent = "Explore Bali\nLike Never Before";
	shInner.appendChild(heading);

	const paragraph = document.createElement("p");
	paragraph.textContent = "One island, endless stories.";
	shInner.appendChild(paragraph);

	const link = document.createElement("a");
	link.href = "html/destinations.html";
	link.className = "btn-discover";
	link.textContent = "Find Your Escape";
	shInner.appendChild(link);

	// Menggabungkan background dan konten ke section-header
	sectionHeader.appendChild(shBackground);
	sectionHeader.appendChild(shInner);

} sectionHeader();

// ===================== DESCRIPTION SECTION =====================
// Fungsi untuk membuat section deskripsi utama tentang Bali
function sectionDescription() {
	const section = document.querySelector(".section-description");

	// Membuat artikel deskripsi
	const article = document.createElement("article");
	article.className = "container-desc";

	// Judul deskripsi
	const heading = document.createElement("h2");
	heading.className = "description-title";
	heading.textContent = "Bali - Where Luxury Meets the Wild ";

	// Menambahkan aksara Bali di judul
	const aksara = document.createElement("span");
	aksara.className = "aksara";
	aksara.textContent = "ᬒᬁ ᬲ᭄ᬯᬲ᭄ᬢ᭄ᬬᬲ᭄ᬢᬸ";
	heading.appendChild(aksara);

	// Paragraf deskripsi
	const paragraph = document.createElement("p");
	paragraph.className = "description-text";

	const hr1 = document.createElement("hr");
	paragraph.appendChild(hr1);

	const text = document.createTextNode(" There's no place quite like Bali. A magical blend of vibrant culture, warm hospitality, breathtaking nature, endless activities, tropical sunshine, flavorful cuisine, lively nightlife, and exquisite stays makes it a world-class destination. Celebrated globally, Bali has received countless awards as a must-visit destination — once in a lifetime, at least. No matter your age, budget, or travel style, there's always something inspiring to discover.");
	paragraph.appendChild(text);

	const hr2 = document.createElement("hr");
	paragraph.appendChild(hr2);

	article.appendChild(heading);
	article.appendChild(paragraph);

	// Menambahkan gambar peta Bali di samping deskripsi
	const mapContainer = document.createElement("aside");
	mapContainer.className = "container-map";

	const mapImg = document.createElement("img");
	mapImg.src = "assets/map-bali.png";
	mapImg.alt = "map-bali";
	mapImg.title = "map bali"
	mapContainer.appendChild(mapImg);

	section.appendChild(article);
	section.appendChild(mapContainer);
}
sectionDescription();

// ===================== LOAD INTRO CONTENT (API) =====================
// Fungsi untuk mengambil deskripsi Bali dan video dari API eksternal
function ambilIntroDariAPI() {
  // === Ambil deskripsi Bali dari API ===
  fetch(baseApiUrl + "search?q=bali")
    .then((response) => response.json())
    .then((data) => {
      const item = data.destination.find((destination) => destination.id === 2);

      if (item) {
        document.querySelector(".intro-text").textContent = item.description;
      } else {
        console.log("Deskripsi untuk ID 2 tidak ditemukan.");
      }
    })
    .catch((error) => {
      console.error("Gagal mengambil deskripsi:", error);
    });

  // === Ambil video dari API (ID 9) ===
  fetch(baseApiUrl + "video")
    .then((response) => response.json())
    .then((videos) => {
      const selectedVideo = videos.find((video) => video.id === 9);

      if (selectedVideo) {
        const youtubeId = selectedVideo.video_url.split("youtu.be/")[1];

        const iframe = document.createElement("iframe");
        iframe.src = `https://www.youtube.com/embed/${youtubeId}?autoplay=1&mute=1`;
        iframe.title = "YouTube video player";
        iframe.setAttribute("allowfullscreen", "true");

        document.getElementById("videoContainer").appendChild(iframe);
      } else {
        console.log("Video dengan ID 9 tidak ditemukan.");
      }
    })
    .catch((error) => {
      console.error("Gagal mengambil video:", error);
    });
} 

// Menjalankan ambilIntroDariAPI setelah seluruh dokumen dimuat
document.addEventListener("DOMContentLoaded", function () {
  ambilIntroDariAPI();
});

// ===================== DISCOVERY SECTION =====================
// Menampilkan fitur-fitur utama (destinasi, budaya, event) secara dinamis
const section = document.querySelector(".section-discovery");

discoveryData.forEach((item) => {
	// Membuat card/kolom untuk tiap fitur
	const figure = document.createElement("figure");
	figure.classList.add("d-col");
	
	const anchor = document.createElement("a");
	anchor.href = item.link;
	
	const img = document.createElement("img");
	img.src = item.imgSrc;
	img.alt = item.imgAlt;
	
	const figcaption = document.createElement("figcaption");
	figcaption.classList.add("caption");
	
	const title = document.createElement("p");
	title.textContent = item.title;
	
	const line = document.createElement("div");
	line.classList.add("line");
	
	const captionTextContainer = document.createElement("div");
	captionTextContainer.classList.add("caption-text");
	
	const description = document.createElement("p");
	description.textContent = item.description;
	
	captionTextContainer.appendChild(description);
	figcaption.appendChild(title);
	figcaption.appendChild(line);
	figcaption.appendChild(captionTextContainer);
	anchor.appendChild(img);
	anchor.appendChild(figcaption);
	figure.appendChild(anchor);
	section.appendChild(figure);
});

// ===================== DETAILS SECTION =====================
// Menampilkan info penting sebelum ke Bali, dalam bentuk <details> dan <summary>
const sectionDetails = document.querySelector(".section-details");

detailsData.forEach((item, index) => {
	const details = document.createElement("details");
	const summary = document.createElement("summary");
	summary.textContent = item.title;
	details.appendChild(summary);

	const contentWrapper = document.createElement("p");
	contentWrapper.textContent = item.content;

	// Jika index 0 , menambahkan link untuk info cuaca
	if (index === 0) {
		const link = document.createElement("a");
		link.href ="https://www.accuweather.com/id/id/denpasar/202196/july-weather/202196";
		link.target = "_blank";
		link.textContent = "Learn more about Bali's weather and seasons..";
		link.title = "click on the text for more information";

		contentWrapper.appendChild(document.createElement("br"));
		contentWrapper.appendChild(link);
	}

	details.appendChild(contentWrapper);
	sectionDetails.appendChild(details);
});

