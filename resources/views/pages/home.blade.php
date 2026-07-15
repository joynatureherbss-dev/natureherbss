@extends('layouts.app')

@section('page', 'home')
@section('title', 'Joy Nature Herbss | Breast Toning Lotion, Stretch Marks & V Tightening Cream')
@section('description', 'Discover Joy Nature Herbss botanical body care: Breast Toning Lotion with shea & niacinamide, Stretch Marks Cream from nature to health, and Advance V Tightening Cream. Full ingredients, directions, and care guides.')
@section('keywords', 'Joy Nature Herbss, breast toning lotion, stretch marks cream, v tightening cream, shea butter cream India, intimate care cream, reduce stretch marks')
@section('canonical', route('home'))

@push('jsonld')
<script type="application/ld+json">
{!! json_encode([
    '@context' => 'https://schema.org',
    '@type' => 'WebSite',
    'name' => 'Joy Nature Herbss',
    'url' => route('home'),
], JSON_UNESCAPED_SLASHES|JSON_UNESCAPED_UNICODE) !!}
</script>
<script type="application/ld+json">
{!! json_encode([
    '@context' => 'https://schema.org',
    '@type' => 'ItemList',
    'name' => 'Joy Nature Herbss Products',
    'itemListElement' => collect($products)->values()->map(fn ($p, $i) => [
        '@type' => 'ListItem',
        'position' => $i + 1,
        'name' => $p['name'],
        'url' => route('product', $p['slug']),
    ])->all(),
], JSON_UNESCAPED_SLASHES|JSON_UNESCAPED_UNICODE) !!}
</script>
@endpush

@section('content')
<section class="hero">
    <div class="hero-blob a"></div>
    <div class="hero-blob b"></div>
    <div class="hero-blob c"></div>
    <div class="container position-relative">
        <div class="row align-items-center g-4">
            <div class="col-lg-6 reveal">
                <span class="pill mb-3">Joy Nature Herbss · From Nature to Health</span>
                <h1 class="display-4 fw-bold mb-3">
                    Botanical body care for<br>
                    <span class="text-gradient-forest">firmness, marks & comfort.</span>
                </h1>
                <p class="lead text-muted mb-4" style="max-width:36rem;">
                    Shop Joy Nature Herbss Breast Toning Lotion, Stretch Marks Cream, and V Tightening Cream — ingredient-transparent formulas with clear directions for everyday rituals.
                </p>
                <div class="d-flex flex-wrap gap-2 mb-4">
                    <a href="#products" class="btn btn-forest rounded-pill px-4" data-track="cta" data-track-label="hero_shop_products">Shop products</a>
                    <a href="{{ route('resources') }}" class="btn btn-outline-forest rounded-pill px-4" data-track="cta" data-track-label="hero_read_guides">Read care guides</a>
                </div>
                <div class="d-flex flex-wrap gap-3 small text-muted">
                    <span>✓ Full ingredient lists</span>
                    <span>✓ All-skin-type options</span>
                    <span>✓ Practical how-to guides</span>
                </div>
            </div>
            <div class="col-lg-6 reveal">
                <div class="hero-product-slider" data-hero-slider data-interval="3500">
                    <div class="hero-slider-track">
                        @foreach($products as $i => $product)
                            <a href="{{ route('product', $product['slug']) }}"
                               class="hero-slide {{ $i === 0 ? 'is-active' : '' }}"
                               data-slide-index="{{ $i }}"
                               aria-label="{{ $product['name'] }}">
                                <img
                                    src="{{ asset($product['image']) }}"
                                    alt="{{ $product['name'] }}"
                                    class="hero-slide-img"
                                    width="720"
                                    height="720"
                                    {{ $i === 0 ? '' : 'loading=lazy' }}
                                >
                                <span class="hero-slide-caption glass shadow-soft">
                                    <strong>{{ $product['shortName'] }}</strong>
                                    <span>{{ $product['tagline'] }}</span>
                                </span>
                            </a>
                        @endforeach
                    </div>
                    <div class="hero-slider-dots" role="tablist" aria-label="Product slides">
                        @foreach($products as $i => $product)
                            <button type="button"
                                    class="hero-dot {{ $i === 0 ? 'is-active' : '' }}"
                                    data-slide-to="{{ $i }}"
                                    aria-label="Show {{ $product['shortName'] }}"></button>
                        @endforeach
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<div class="marquee-wrap" aria-hidden="true">
    <div class="marquee-track">
        @php $items = ['Shea Butter','Niacinamide','Sweet Almond Oil','Glycerin','Jojoba Oil','Grape Seed Oil','Ceramides','Peptides','Aloe Vera','Witch Hazel','Vitamin E','Hydrolyzed Collagen']; @endphp
        @foreach([1,2] as $loopCopy)
            @foreach($items as $item)
                <span>{{ $item }} ·</span>
            @endforeach
        @endforeach
    </div>
</div>

<section id="products" class="py-5" data-track-section="products">
    <div class="container">
        <div class="text-center mb-5 reveal">
            <h2 class="section-title">Our Joy Nature Herbss product range</h2>
            <p class="text-muted mx-auto" style="max-width:40rem;">Three focused formulas for breast contour care, stretch mark–prone skin, and intimate tightening comfort — each with packaging claims, net size, and full INCI-style ingredient transparency.</p>
        </div>
        <div class="row g-4">
            @foreach($products as $product)
                @php $a = $product['accent']; @endphp
                <div class="col-md-4 reveal">
                    <article class="product-card h-100 p-3 tilt-card"
                             style="--card-bg: {{ $a['bg'] ?? $a['soft'] }}; --card-soft: {{ $a['soft'] }}; --card-primary: {{ $a['primary'] }}; --card-text: {{ $a['text'] }}; --card-glow: {{ $a['glow'] }};">
                        <div class="mb-3">
                            @include('partials.product-model', [
                                'slug' => $product['slug'],
                                'name' => $product['name'],
                                'image' => asset($product['image']),
                                'accent' => $a,
                                'chips' => [],
                            ])
                        </div>
                        <span class="badge product-card-badge rounded-pill mb-2">{{ $product['badge'] }}</span>
                        <h3 class="h4 font-serif product-card-title">{{ $product['name'] }}</h3>
                        <p class="small mb-2" style="color:{{ $a['text'] }}; opacity:.85;">{{ $product['tagline'] }}</p>
                        <p class="small mb-3 text-muted">{{ \Illuminate\Support\Str::limit($product['description'], 110) }}</p>
                        <div class="d-flex justify-content-between align-items-center gap-2">
                            <strong style="color:{{ $a['text'] }};">₹{{ number_format($product['price']) }}</strong>
                            <a href="{{ route('product', $product['slug']) }}" class="btn btn-sm btn-product-theme rounded-pill">View details</a>
                        </div>
                    </article>
                </div>
            @endforeach
        </div>
    </div>
</section>

<section class="py-5" data-track-section="why">
    <div class="container">
        <div class="row g-4 align-items-start">
            <div class="col-lg-5 reveal">
                <h2 class="section-title mb-3">Why choose Joy Nature Herbss?</h2>
                <p class="text-muted">We build content-rich product pages so you can compare claims, ingredients, directions, cautions, and expected skin feel before you enquire — the same details printed on the pack, organised for easy reading and search.</p>
            </div>
            <div class="col-lg-7">
                <div class="row g-3">
                    @foreach([
                        ['Packaging-true claims', 'Product copy mirrors box claims: firm & lift, reduce stretch marks, V-tightening comfort, and more.'],
                        ['Full ingredient lists', 'See highlighted actives plus complete side-panel ingredients for every cream and lotion.'],
                        ['Clear how-to steps', 'Twice-daily massage routines, damp-skin application, pea-sized intimate use — explained simply.'],
                        ['Care resources', 'Guides and FAQs help you build a consistent ritual without guesswork.'],
                    ] as $card)
                        <div class="col-md-6 reveal">
                            <div class="soft-panel p-3 h-100">
                                <h3 class="h6 font-serif mb-1">{{ $card[0] }}</h3>
                                <p class="small text-muted mb-0">{{ $card[1] }}</p>
                            </div>
                        </div>
                    @endforeach
                </div>
            </div>
        </div>
    </div>
</section>

<section class="py-5 bg-white bg-opacity-25" data-track-section="howto">
    <div class="container">
        <div class="text-center mb-4 reveal">
            <h2 class="section-title">How to build your Joy Nature Herbss ritual</h2>
            <p class="text-muted">Match the formula to your goal, then stay consistent.</p>
        </div>
        <div class="row g-4">
            <div class="col-md-4 reveal">
                <div class="soft-panel p-4 h-100">
                    <h3 class="h5 font-serif">1. Contour & nourish</h3>
                    <p class="small text-muted">Choose <a href="{{ route('product', 'breast-toning') }}">Breast Toning Lotion</a> for firm, lift, and nourishment with upward circular massage twice daily.</p>
                </div>
            </div>
            <div class="col-md-4 reveal">
                <div class="soft-panel p-4 h-100">
                    <h3 class="h5 font-serif">2. Smooth stretch-prone skin</h3>
                    <p class="small text-muted">Use <a href="{{ route('product', 'stretch-mark') }}">Stretch Marks Cream</a> on damp skin across abdomen, thighs, hips, and more — twice daily.</p>
                </div>
            </div>
            <div class="col-md-4 reveal">
                <div class="soft-panel p-4 h-100">
                    <h3 class="h5 font-serif">3. Intimate comfort</h3>
                    <p class="small text-muted">Apply a pea-sized amount of <a href="{{ route('product', 'vaginal-tightening') }}">V Tightening Cream</a> as directed for temporary tightening sensation and firmness feel.</p>
                </div>
            </div>
        </div>
    </div>
</section>

<section class="facts-ribbon py-4 py-lg-5" data-track-section="stats">
    <div class="container">
        <div class="facts-ribbon-inner reveal">
            @foreach([
                ['value' => '3', 'label' => 'Hero formulas'],
                ['value' => '100 ml', 'label' => 'Breast Toning size'],
                ['value' => '50 g', 'label' => 'Cream pack sizes'],
                ['value' => '2×', 'label' => 'Daily best-result use'],
            ] as $i => $stat)
                @if($i > 0)
                    <div class="facts-divider" aria-hidden="true"></div>
                @endif
                <div class="facts-item">
                    <div class="facts-item-value">{{ $stat['value'] }}</div>
                    <div class="facts-item-label">{{ $stat['label'] }}</div>
                </div>
            @endforeach
        </div>
    </div>
</section>

<section class="py-5" data-track-section="resources">
    <div class="container">
        <div class="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4 reveal">
            <div>
                <h2 class="section-title mb-2">Care guides & resources</h2>
                <p class="text-muted mb-0">SEO-friendly educational articles tied directly to Joy Nature Herbss products.</p>
            </div>
            <a href="{{ route('resources') }}" class="btn btn-outline-forest rounded-pill">All resources</a>
        </div>
        <div class="row g-4">
            @foreach(array_slice($guides, 0, 3) as $guide)
                <div class="col-md-4 reveal">
                    <article class="soft-panel p-4 h-100 shadow-soft">
                        <div class="small text-muted mb-2">{{ $guide['readMinutes'] }} min read</div>
                        <h3 class="h5 font-serif"><a class="text-decoration-none text-dark" href="{{ route('resource.show', $guide['slug']) }}">{{ $guide['title'] }}</a></h3>
                        <p class="small text-muted">{{ $guide['excerpt'] }}</p>
                        <a href="{{ route('resource.show', $guide['slug']) }}" class="small fw-semibold" style="color:var(--forest);">Read guide →</a>
                    </article>
                </div>
            @endforeach
        </div>
    </div>
</section>

<section class="py-5" data-track-section="testimonials">
    <div class="container">
        <div class="text-center mb-4 reveal">
            <h2 class="section-title">What customers say about their routine</h2>
        </div>
        <div class="row g-4">
            @foreach($products as $product)
                @php $review = $product['reviews'][0]; @endphp
                <div class="col-md-4 reveal">
                    <div class="soft-panel p-4 h-100 shadow-soft">
                        <div class="mb-2" style="color:var(--gold);">{{ str_repeat('★', $review['rating']) }}</div>
                        <p class="mb-3">“{{ $review['text'] }}”</p>
                        <div class="small fw-semibold">{{ $review['name'] }} · {{ $review['location'] }}</div>
                        <a class="small" href="{{ route('product', $product['slug']) }}" style="color:{{ $product['accent']['text'] }};">{{ $product['shortName'] }} →</a>
                    </div>
                </div>
            @endforeach
        </div>
    </div>
</section>

<section class="py-5" data-track-section="faq">
    <div class="container" style="max-width:860px;">
        <div class="text-center mb-4 reveal">
            <h2 class="section-title">Frequently asked questions</h2>
            <p class="text-muted">Quick answers for shoppers comparing Joy Nature Herbss body care.</p>
        </div>
        <div class="accordion reveal" id="homeFaq">
            @foreach(array_slice($faqs, 0, 5) as $i => $faq)
                <div class="accordion-item border-0 mb-2 soft-panel overflow-hidden">
                    <h3 class="accordion-header">
                        <button class="accordion-button {{ $i ? 'collapsed' : '' }}" type="button" data-bs-toggle="collapse" data-bs-target="#hf{{ $i }}">
                            {{ $faq['q'] }}
                        </button>
                    </h3>
                    <div id="hf{{ $i }}" class="accordion-collapse collapse {{ $i ? '' : 'show' }}" data-bs-parent="#homeFaq">
                        <div class="accordion-body text-muted">{{ $faq['a'] }}</div>
                    </div>
                </div>
            @endforeach
        </div>
        <div class="text-center mt-3">
            <a href="{{ route('faq') }}" class="btn btn-sm btn-outline-forest rounded-pill">View all FAQs</a>
        </div>
    </div>
</section>

<section class="py-4" data-track-section="enquire_cta">
    <div class="container">
        <div class="soft-panel p-4 p-md-5 shadow-glow-gold reveal" style="background:linear-gradient(120deg,#2F5D43,#3d6e50 55%,#C9A35A); color:#F5EFDF;">
            <div class="row align-items-center g-3">
                <div class="col-lg-8">
                    <h2 class="font-serif mb-2">Ready to enquire about a formula?</h2>
                    <p class="mb-0 opacity-85">Open a product page for ingredients, directions, and a discreet enquiry form — or browse our resource hub first.</p>
                </div>
                <div class="col-lg-4 text-lg-end d-flex flex-wrap gap-2 justify-content-lg-end">
                    <a href="{{ route('contact') }}" class="btn btn-gold rounded-pill px-4">Contact us</a>
                    <a href="{{ route('resources') }}" class="btn btn-outline-light rounded-pill px-4">Resources</a>
                </div>
            </div>
        </div>
    </div>
</section>
@endsection
