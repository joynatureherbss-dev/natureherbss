<!DOCTYPE html>
<html lang="en-IN">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    @php
        $pageTitle = trim($__env->yieldContent('title', 'Joy Nature Herbss | Breast Toning, Stretch Marks & V Tightening Creams'));
        $pageDescription = trim($__env->yieldContent('description', 'Shop Joy Nature Herbss botanical body care: Breast Toning Lotion, Stretch Marks Cream, and V Tightening Cream. Ingredient-transparent formulas for firmness, smoothness, and intimate comfort.'));
        $canonical = trim($__env->yieldContent('canonical', url()->current()));
        $ogImage = trim($__env->yieldContent('og_image', asset('img/logo.png')));
        $robots = trim($__env->yieldContent('robots', 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1'));
    @endphp
    <title>{{ $pageTitle }}</title>
    <meta name="description" content="{{ $pageDescription }}">
    <meta name="robots" content="{{ $robots }}">
    <meta name="author" content="Joy Nature Herbss">
    <meta name="theme-color" content="#2F5D43">
    <meta name="keywords" content="@yield('keywords', 'Joy Nature Herbss, breast toning lotion, stretch marks cream, v tightening cream, shea butter body cream, botanical body care India')">
    <link rel="canonical" href="{{ $canonical }}">
    <link rel="alternate" hreflang="en-IN" href="{{ $canonical }}">
    <link rel="alternate" hreflang="x-default" href="{{ $canonical }}">

    <meta property="og:locale" content="en_IN">
    <meta property="og:type" content="@yield('og_type', 'website')">
    <meta property="og:site_name" content="Joy Nature Herbss">
    <meta property="og:title" content="{{ $pageTitle }}">
    <meta property="og:description" content="{{ $pageDescription }}">
    <meta property="og:url" content="{{ $canonical }}">
    <meta property="og:image" content="{{ $ogImage }}">

    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="{{ $pageTitle }}">
    <meta name="twitter:description" content="{{ $pageDescription }}">
    <meta name="twitter:image" content="{{ $ogImage }}">

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,700;1,500&display=swap" rel="stylesheet">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="{{ asset('css/brand.css') }}" rel="stylesheet">
    @stack('styles')

    <script type="application/ld+json">
    {!! json_encode([
        '@context' => 'https://schema.org',
        '@type' => 'Organization',
        'name' => 'Joy Nature Herbss',
        'url' => url('/'),
        'logo' => asset('img/logo.png'),
        'email' => 'contact@natureherbss.com',
        'telephone' => '+919848000021',
        'description' => 'Joy Nature Herbss botanical body care for breast toning, stretch marks, and intimate tightening comfort.',
    ], JSON_UNESCAPED_SLASHES|JSON_UNESCAPED_UNICODE|JSON_PRETTY_PRINT) !!}
    </script>
    @stack('jsonld')
</head>
<body class="bg-grain" data-page="@yield('page', 'home')">
    <div id="scroll-progress" aria-hidden="true"></div>
    @include('partials.navbar')
    <main id="main-content">
        @yield('content')
    </main>
    @include('partials.footer')
    @include('partials.floating-contact')

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
    <script src="{{ asset('js/tracker.js') }}"></script>
    <script src="{{ asset('js/site.js') }}"></script>
    @stack('scripts')
</body>
</html>
