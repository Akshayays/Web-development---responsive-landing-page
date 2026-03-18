document.addEventListener('DOMContentLoaded', function () {
	const nav = document.getElementById('mainNav');
	const navToggle = document.getElementById('navToggle');
	const navLinks = document.getElementById('navLinks');

	function onScroll() {
		if (window.scrollY > 80) {
			nav.classList.add('scrolled');
		} else {
			nav.classList.remove('scrolled');
		}
	}

	window.addEventListener('scroll', onScroll, { passive: true });
	onScroll();

	navToggle.addEventListener('click', function () {
		const open = navLinks.classList.toggle('open');
		navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
	});

	// close mobile menu when a link is clicked
	navLinks.addEventListener('click', function (e) {
		if (e.target.tagName === 'A' && navLinks.classList.contains('open')) {
			navLinks.classList.remove('open');
			navToggle.setAttribute('aria-expanded', 'false');
		}
	});
});
