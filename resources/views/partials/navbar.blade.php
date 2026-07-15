<nav class="navbar navbar-expand-lg site-nav glass sticky-top" aria-label="Primary">
    <div class="container nav-bar-inner">
        <a class="navbar-brand site-logo-link" href="{{ route('home') }}" aria-label="Joy Nature Herbss home">
            <img
                src="{{ asset('img/logo.png') }}"
                alt="Joy Nature Herbss"
                class="site-logo site-logo-nav"
                width="250"
                height="64"
            >
        </a>

        <button
            class="navbar-toggler nav-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNav"
            aria-controls="mainNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
        >
            <span class="nav-toggler-bar"></span>
            <span class="nav-toggler-bar"></span>
            <span class="nav-toggler-bar"></span>
        </button>

        <div class="collapse navbar-collapse" id="mainNav">
            <ul class="navbar-nav nav-menu">
                <li class="nav-item">
                    <a class="nav-link nav-link-custom {{ ($active ?? '') === 'home' ? 'active' : '' }}" href="{{ route('home') }}">Home</a>
                </li>
                @foreach($products as $p)
                    <li class="nav-item">
                        <a class="nav-link nav-link-custom {{ ($active ?? '') === $p['slug'] ? 'active' : '' }}" href="{{ route('product', $p['slug']) }}">{{ $p['shortName'] }}</a>
                    </li>
                @endforeach
                <li class="nav-item">
                    <a class="nav-link nav-link-custom {{ ($active ?? '') === 'resources' ? 'active' : '' }}" href="{{ route('resources') }}">Resources</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link nav-link-custom {{ ($active ?? '') === 'faq' ? 'active' : '' }}" href="{{ route('faq') }}">FAQ</a>
                </li>
            </ul>

            <div class="nav-cta-wrap">
                <a class="btn btn-forest btn-sm rounded-pill px-3 nav-shop-btn" href="{{ route('contact') }}" data-track="cta" data-track-label="nav_enquire_now">Enquire Now</a>
            </div>
        </div>
    </div>
</nav>
