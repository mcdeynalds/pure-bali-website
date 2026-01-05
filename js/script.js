// ===================== BASE API URL =====================
// API yg akan di pakai di web ini
const baseApiUrl = "https://my-vacation.vercel.app/api/";

// ===================== EFEK SCROLL HEADER =====================
// Menambahkan/ menghapus class 'scrolled' pada header saat user scroll
window.addEventListener("scroll", function () {
	const header = document.querySelector("header");

	if (window.scrollY > 50) {
		// Jika scroll lebih dari 50px, header diberi efek 
		header.classList.add("scrolled");
	} else {
		// Jika scroll kurang dari 50px, efek dihapus
		header.classList.remove("scrolled");
	}
});

// ===================== HIGHLIGHT MENU NAVBAR =====================
// Memberi class 'active' pada menu navbar sesuai halaman yang sedang dibuka
document.addEventListener("DOMContentLoaded", function () {
	// mengambil nama file halaman saat ini
	const currentPage = window.location.pathname.split("/").pop() || "index.html";

	// mengambil semua link menu di navbar
	const menuLinks = document.querySelectorAll(".navbar-items a");

	// Loop setiap link, tambahkan class 'active' jika href sama dengan halaman saat ini
	menuLinks.forEach((link) => {
		if (link.getAttribute("href") === currentPage) {
			link.classList.add("active");
		}
	});
});

// ===================== NAVBAR MOBILE (HAMBURGER) =====================
// Fungsi untuk menampilkan dan menyembunyikan navbar versi mobile
function navbarMobile(){
	// Icon hamburger Menu
	const humberger = document.querySelector("#humberger");
	const sideNavbar = document.querySelector(".navbar-mobile");
	// Icon close
	const close = document.querySelector("#close");

	// Saat hamburger diklik, tampilkan navbar mobile
	humberger.addEventListener('click', () => {
		sideNavbar.classList.add('onlen');
	})
	
	// Saat tombol close diklik, sembunyikan navbar mobile
	close.addEventListener('click', () => {
		sideNavbar.classList.remove('onlen');
	})

} navbarMobile();