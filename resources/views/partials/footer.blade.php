<footer class="site-footer mt-5 pt-5 pb-4">
    <div class="container">
        <div class="row g-3 pb-4 border-bottom border-secondary-subtle text-center text-md-start">
            <div class="col-md-4">🌿 Ingredient Transparent</div>
            <div class="col-md-4">🔒 Discreet Packaging</div>
            <div class="col-md-4">💬 Call & WhatsApp Support</div>
        </div>
        <div class="row g-4 py-4">
            <div class="col-lg-4">
                <a href="{{ route('home') }}" class="d-inline-block mb-3" aria-label="Joy Nature Herbss home">
                    <img
                        src="{{ asset('img/logo.png') }}"
                        alt="Joy Nature Herbss"
                        class="site-logo site-logo-footer"
                        width="320"
                        height="128"
                    >
                </a>
                <p class="small opacity-75 mb-3">Botanical body care for breast toning, stretch marks, and intimate comfort — clear claims, full ingredient lists, and practical routines.</p>
                <p class="small opacity-75 mb-0">From Nature to Health.</p>
            </div>
            <div class="col-6 col-lg-2">
                <h2 class="footer-heading h6 text-uppercase small mb-3">Products</h2>
                <ul class="list-unstyled small mb-0">
                    @foreach($products as $p)
                        <li class="mb-2"><a href="{{ route('product', $p['slug']) }}">{{ $p['name'] }}</a></li>
                    @endforeach
                </ul>
            </div>
            <div class="col-6 col-lg-3">
                <h2 class="footer-heading h6 text-uppercase small mb-3">Learn</h2>
                <ul class="list-unstyled small mb-0">
                    <li class="mb-2"><a href="{{ route('resources') }}">Care Guides & Resources</a></li>
                    <li class="mb-2"><a href="{{ route('faq') }}">FAQs</a></li>
                    <li class="mb-2"><a href="{{ route('about') }}">About Joy Nature Herbss</a></li>
                    <li class="mb-2"><a href="{{ route('contact') }}">Contact & Enquiries</a></li>
                    <li class="mb-2"><a href="{{ route('sitemap') }}">XML Sitemap</a></li>
                </ul>
            </div>
            <div class="col-lg-3">
                <h2 class="footer-heading h6 text-uppercase small mb-3">Contact</h2>
                <ul class="list-unstyled small mb-0">
                    <li class="mb-2"><a href="mailto:contact@natureherbss.com">contact@natureherbss.com</a></li>
                    <li class="mb-2"><a href="tel:+919848000021">+91 98480 00021</a></li>
                </ul>
            </div>
        </div>
        <div class="footer-copy small text-center pt-2">
            © {{ date('Y') }} Joy Nature Herbss. Cosmetic body care information for education and shopping — not medical advice.
        </div>
    </div>
</footer>
