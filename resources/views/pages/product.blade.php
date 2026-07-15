@extends('layouts.app')

@section('page', 'product')
@section('title', $product['name'].' | Buy Joy Nature Herbss Body Care')
@section('description', \Illuminate\Support\Str::limit($product['description'].' '.$product['tagline'].' Net: '.($product['netWeight'] ?? 'see pack').'. Ingredients, directions, benefits & enquiries.', 158))
@section('keywords', $product['name'].', '.$product['shortName'].', Joy Nature Herbss, '.implode(', ', array_column($product['ingredients'], 'name')))
@section('canonical', route('product', $product['slug']))
@section('og_type', 'product')
@section('og_image', asset($product['image']))

@push('jsonld')
<script type="application/ld+json">
{!! json_encode([
    '@context' => 'https://schema.org',
    '@type' => 'Product',
    'name' => $product['name'],
    'description' => $product['description'],
    'sku' => $product['slug'],
    'image' => asset($product['image']),
    'brand' => ['@type' => 'Brand', 'name' => 'Joy Nature Herbss'],
    'offers' => [
        '@type' => 'Offer',
        'priceCurrency' => 'INR',
        'price' => (string) $product['price'],
        'availability' => 'https://schema.org/InStock',
        'url' => route('product', $product['slug']),
    ],
], JSON_UNESCAPED_SLASHES|JSON_UNESCAPED_UNICODE) !!}
</script>
<script type="application/ld+json">
{!! json_encode([
    '@context' => 'https://schema.org',
    '@type' => 'BreadcrumbList',
    'itemListElement' => [
        ['@type' => 'ListItem', 'position' => 1, 'name' => 'Home', 'item' => route('home')],
        ['@type' => 'ListItem', 'position' => 2, 'name' => $product['shortName'], 'item' => route('product', $product['slug'])],
    ],
], JSON_UNESCAPED_SLASHES|JSON_UNESCAPED_UNICODE) !!}
</script>
@endpush

@section('content')
@php
    $a = $product['accent'];
    $pageBg = $a['bg'] ?? $a['soft'];
@endphp
<style>
    body[data-page="product"] {
        --p: {{ $a['primary'] }};
        --s: {{ $a['secondary'] }};
        --soft: {{ $a['soft'] }};
        --t: {{ $a['text'] }};
        --page-bg: {{ $pageBg }};
        background:
            radial-gradient(circle at 12% 10%, {{ $a['soft'] }} 0%, transparent 42%),
            radial-gradient(circle at 88% 18%, {{ $a['glow'] }}33 0%, transparent 40%),
            linear-gradient(180deg, {{ $pageBg }} 0%, {{ $a['soft'] }} 38%, #FAF6EC 72%);
    }
    .product-accent { --p: {{ $a['primary'] }}; --s: {{ $a['secondary'] }}; --soft: {{ $a['soft'] }}; --t: {{ $a['text'] }}; }
    .product-theme-band {
        background: linear-gradient(135deg, {{ $a['soft'] }}, {{ $pageBg }} 55%, {{ $a['glow'] }}33);
    }
    .btn-outline-forest { border-color: {{ $a['primary'] }}; color: {{ $a['primary'] }}; }
    .btn-outline-forest:hover { background: {{ $a['primary'] }}; border-color: {{ $a['primary'] }}; color: #fff; }
    .site-nav { border-bottom-color: {{ $a['secondary'] }}55; }
</style>

<section class="py-4 product-accent product-theme-band product-page" data-product-slug="{{ $product['slug'] }}">
    <div class="container">
        <nav aria-label="Breadcrumb" class="small text-muted mb-2">
            <a href="{{ route('home') }}" class="text-muted text-decoration-none">Home</a>
            <span class="mx-1">/</span>
            <a href="{{ route('home') }}#products" class="text-muted text-decoration-none">Products</a>
            <span class="mx-1">/</span>
            <span>{{ $product['shortName'] }}</span>
        </nav>
        <div class="row align-items-center g-4 mt-1">
            <div class="col-lg-6 reveal">
                @include('partials.product-model', [
                    'slug' => $product['slug'],
                    'name' => $product['name'],
                    'image' => asset($product['image']),
                    'accent' => $a,
                    'chips' => array_slice($product['heroStat'], 0, 3),
                    'zoomable' => true,
                ])
            </div>
            <div class="col-lg-6 reveal">
                <span class="badge rounded-pill mb-2" style="background:{{ $a['soft'] }}; color:{{ $a['text'] }};">{{ $product['badge'] }}</span>
                <div class="text-muted small mb-1">{{ $product['subtitle'] }}</div>
                <h1 class="display-5 font-serif mb-2">{{ $product['name'] }}</h1>
                <p class="fst-italic font-serif fs-4 mb-3" style="color:{{ $a['text'] }};">{{ $product['tagline'] }}</p>
                <p class="text-muted">{{ $product['description'] }}</p>
                <div class="d-flex align-items-baseline gap-2 mb-4">
                    <span class="fs-3 fw-bold">₹{{ number_format($product['price']) }}</span>
                    <span class="text-muted text-decoration-line-through">₹{{ number_format($product['originalPrice']) }}</span>
                    <span class="badge" style="background:{{ $a['primary'] }};">Save {{ $savePercent }}%</span>
                </div>
                <div class="d-flex flex-wrap gap-2 mb-3">
                    <a href="#lead" class="btn rounded-pill px-4 text-white" style="background:{{ $a['primary'] }};" data-track="cta" data-track-label="enquire_{{ $product['slug'] }}">Enquire now</a>
                    <a
                        href="https://wa.me/919848000021?text={{ urlencode('Hi Joy Nature Herbss, I would like to enquire about '.$product['shortName'].'.') }}"
                        class="btn btn-outline-forest rounded-pill px-4"
                        target="_blank"
                        rel="noopener noreferrer"
                        data-track="cta"
                        data-track-label="whatsapp_{{ $product['slug'] }}"
                    >WhatsApp</a>
                </div>
                <div class="d-flex flex-wrap gap-3 small text-muted">
                    <span>🔒 Discreet packaging</span>
                    <span>🌿 Full ingredients</span>
                    @if(!empty($product['netWeight']))
                        <span>📦 {{ $product['netWeight'] }}</span>
                    @endif
                </div>
                @if(!empty($product['warnings']))
                    <div class="small text-muted mt-3">
                        @foreach($product['warnings'] as $warning)
                            <div>⚠️ {{ $warning }}</div>
                        @endforeach
                    </div>
                @endif
            </div>
        </div>
    </div>
</section>

<section class="py-5">
    <div class="container">
        <h2 class="section-title text-center mb-4 reveal">Benefits</h2>
        <div class="row g-3">
            @foreach($product['benefits'] as $b)
                <div class="col-md-6 col-lg-3 reveal">
                    <div class="soft-panel p-3 h-100 tilt-card">
                        <div class="fs-3 mb-2">{{ $b['icon'] }}</div>
                        <h3 class="h6 font-serif">{{ $b['title'] }}</h3>
                        <p class="small text-muted mb-0">{{ $b['description'] }}</p>
                    </div>
                </div>
            @endforeach
        </div>
    </div>
</section>

<section class="py-5" style="background:linear-gradient(180deg, {{ $a['soft'] }}, transparent);">
    <div class="container">
        <h2 class="section-title text-center mb-4 reveal">Key ingredients</h2>
        <div class="row g-3">
            @foreach($product['ingredients'] as $ing)
                <div class="col-6 col-md-4 col-lg-3 reveal">
                    <div class="soft-panel p-3 h-100 text-center">
                        <div class="fs-2 mb-2">{{ $ing['emoji'] }}</div>
                        <h3 class="h6 mb-1">{{ $ing['name'] }}</h3>
                        <p class="small text-muted mb-0">{{ $ing['benefit'] }}</p>
                    </div>
                </div>
            @endforeach
        </div>

        @if(!empty($product['ingredientsFull']))
            <div class="soft-panel p-4 mt-4 reveal">
                <h3 class="h6 font-serif mb-3">Full ingredient list</h3>
                <div class="d-flex flex-wrap gap-2">
                    @foreach($product['ingredientsFull'] as $item)
                        <span class="pill">{{ $item }}</span>
                    @endforeach
                </div>
                @if(!empty($product['packNote']))
                    <p class="small text-muted mt-3 mb-0"><em>{{ $product['packNote'] }}</em></p>
                @endif
            </div>
        @endif
    </div>
</section>

<section class="py-5">
    <div class="container" style="max-width:720px;">
        <h2 class="section-title text-center mb-4 reveal">How to use</h2>
        @foreach($product['steps'] as $i => $step)
            <div class="d-flex gap-3 mb-3 reveal">
                <div class="rounded-circle d-grid place-items-center fw-bold text-white flex-shrink-0" style="width:42px;height:42px;background:{{ $a['primary'] }}; place-items:center; display:grid;">{{ $i+1 }}</div>
                <div>
                    <h3 class="h6 mb-1">{{ $step['title'] }}</h3>
                    <p class="small text-muted mb-0">{{ $step['description'] }}</p>
                </div>
            </div>
        @endforeach
    </div>
</section>

<section class="py-5">
    <div class="container">
        <h2 class="section-title text-center mb-4 reveal">Before & after</h2>
        <div class="row g-3">
            @foreach($product['beforeAfter'] as $ba)
                <div class="col-md-6 reveal">
                    <div class="soft-panel overflow-hidden h-100">
                        <div class="row g-0 h-100">
                            <div class="col-6 p-3 bg-light">
                                <div class="small text-muted mb-1">Before</div>
                                <p class="mb-0 small">{{ $ba['before'] }}</p>
                            </div>
                            <div class="col-6 p-3" style="background:{{ $a['soft'] }};">
                                <div class="small mb-1" style="color:{{ $a['text'] }};">After</div>
                                <p class="mb-2 small">{{ $ba['after'] }}</p>
                                <strong style="color:{{ $a['primary'] }};">{{ $ba['metric'] }}</strong>
                            </div>
                        </div>
                    </div>
                </div>
            @endforeach
        </div>
    </div>
</section>

<section class="py-5">
    <div class="container">
        <h2 class="section-title text-center mb-4 reveal">Reviews</h2>
        <div class="row g-3">
            @foreach($product['reviews'] as $review)
                <div class="col-md-4 reveal">
                    <div class="soft-panel p-4 h-100">
                        <div style="color:var(--gold);">{{ str_repeat('★', $review['rating']) }}</div>
                        <p class="my-3">“{{ $review['text'] }}”</p>
                        <div class="small fw-semibold">{{ $review['name'] }} · {{ $review['location'] }}</div>
                        <div class="small text-muted">{{ $review['weeks'] }}</div>
                    </div>
                </div>
            @endforeach
        </div>
    </div>
</section>

<section id="lead" class="py-5" style="background:{{ $a['soft'] }};">
    <div class="container">
        <div class="row g-4 align-items-start">
            <div class="col-lg-5 reveal">
                <h2 class="section-title mb-3">Enquire about {{ $product['shortName'] }}</h2>
                <ul class="list-unstyled text-muted">
                    <li class="mb-2">✓ Discreet packaging on every order</li>
                    <li class="mb-2">✓ Expert guidance within 24 hours</li>
                    <li class="mb-2">✓ 30-day satisfaction support</li>
                </ul>
            </div>
            <div class="col-lg-7 reveal">
                <form id="lead-form" class="soft-panel p-4 shadow-soft" data-product="{{ $product['slug'] }}">
                    <div class="row g-3">
                        <div class="col-md-6">
                            <label class="form-label">Name *</label>
                            <input type="text" name="name" class="form-control" required>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label">Phone</label>
                            <input type="tel" name="phone" class="form-control">
                        </div>
                        <div class="col-12">
                            <label class="form-label">Email *</label>
                            <input type="email" name="email" class="form-control" required>
                        </div>
                        <div class="col-12">
                            <label class="form-label">Message</label>
                            <textarea name="message" rows="3" class="form-control" placeholder="Tell us what you’re looking for…"></textarea>
                        </div>
                        <div class="col-12">
                            <button type="submit" class="btn text-white rounded-pill px-4" style="background:{{ $a['primary'] }};" data-track="cta" data-track-label="lead_submit_{{ $product['slug'] }}">Send enquiry</button>
                        </div>
                    </div>
                    <div id="lead-success" class="alert alert-success mt-3 d-none">Thank you — we’ll be in touch shortly.</div>
                    <div id="lead-error" class="alert alert-danger mt-3 d-none"></div>
                </form>
            </div>
        </div>
    </div>
</section>

<section class="py-5">
    <div class="container" style="max-width:800px;">
        <h2 class="section-title text-center mb-4 reveal">FAQ</h2>
        <div class="accordion reveal" id="faq">
            @foreach($product['faqs'] as $i => $faq)
                <div class="accordion-item border-0 mb-2 soft-panel overflow-hidden">
                    <h2 class="accordion-header">
                        <button class="accordion-button {{ $i ? 'collapsed' : '' }}" type="button" data-bs-toggle="collapse" data-bs-target="#faq{{ $i }}">
                            {{ $faq['q'] }}
                        </button>
                    </h2>
                    <div id="faq{{ $i }}" class="accordion-collapse collapse {{ $i ? '' : 'show' }}" data-bs-parent="#faq">
                        <div class="accordion-body text-muted">{{ $faq['a'] }}</div>
                    </div>
                </div>
            @endforeach
        </div>
    </div>
</section>

<section class="py-5">
    <div class="container">
        <div class="soft-panel p-4 p-md-5 content-prose reveal">
            <h2 class="section-title h3 mb-3">Why shoppers choose {{ $product['shortName'] }}</h2>
            <p class="text-muted">{{ $product['description'] }} Joy Nature Herbss publishes packaging-aligned benefits, a complete ingredient panel, and step-by-step directions so you can decide with confidence. Pair this page with our <a href="{{ route('resources') }}">care guides</a> and <a href="{{ route('faq') }}">FAQs</a> for a fuller routine.</p>
            <div class="row g-3 mt-2">
                <div class="col-md-4">
                    <h3 class="h6 font-serif">Best for</h3>
                    <p class="small text-muted mb-0">{{ $product['tagline'] }} — {{ $product['subtitle'] }}</p>
                </div>
                <div class="col-md-4">
                    <h3 class="h6 font-serif">Highlighted actives</h3>
                    <p class="small text-muted mb-0">{{ collect($product['ingredients'])->take(4)->pluck('name')->implode(', ') }}</p>
                </div>
                <div class="col-md-4">
                    <h3 class="h6 font-serif">Need help choosing?</h3>
                    <p class="small text-muted mb-0"><a href="#lead">Send an enquiry</a> or <a href="{{ route('contact') }}">contact Joy Nature Herbss</a> for product guidance.</p>
                </div>
            </div>
        </div>
    </div>
</section>

@if(!empty($guides))
<section class="py-4">
    <div class="container">
        <h2 class="section-title h3 text-center mb-4 reveal">Related Joy Nature Herbss resources</h2>
        <div class="row g-3">
            @foreach($guides as $guide)
                <div class="col-md-4 reveal">
                    <article class="soft-panel p-3 h-100">
                        <h3 class="h6 font-serif"><a class="text-decoration-none text-dark" href="{{ route('resource.show', $guide['slug']) }}">{{ $guide['title'] }}</a></h3>
                        <p class="small text-muted mb-2">{{ $guide['excerpt'] }}</p>
                        <a class="small" href="{{ route('resource.show', $guide['slug']) }}" style="color:{{ $a['text'] }};">Read →</a>
                    </article>
                </div>
            @endforeach
        </div>
    </div>
</section>
@endif

<section class="py-5">
    <div class="container">
        <h2 class="section-title text-center mb-4 reveal">You may also like</h2>
        <div class="row g-4">
            @foreach($related as $item)
                @php $ra = $item['accent']; @endphp
                <div class="col-md-6 reveal">
                    <div class="product-card p-3 h-100"
                         style="--card-bg: {{ $ra['bg'] ?? $ra['soft'] }}; --card-soft: {{ $ra['soft'] }}; --card-primary: {{ $ra['primary'] }}; --card-text: {{ $ra['text'] }}; --card-glow: {{ $ra['glow'] }};">
                        <div class="row g-3 align-items-center">
                            <div class="col-5">
                                @include('partials.product-model', [
                                    'slug' => $item['slug'],
                                    'name' => $item['name'],
                                    'image' => asset($item['image']),
                                    'accent' => $ra,
                                    'chips' => [],
                                ])
                            </div>
                            <div class="col-7">
                                <h3 class="h5 font-serif product-card-title">{{ $item['shortName'] }}</h3>
                                <p class="small mb-2" style="color:{{ $ra['text'] }}; opacity:.85;">{{ $item['tagline'] }}</p>
                                <a href="{{ route('product', $item['slug']) }}" class="btn btn-sm btn-product-theme rounded-pill">Explore</a>
                            </div>
                        </div>
                    </div>
                </div>
            @endforeach
        </div>
    </div>
</section>
@endsection

@push('scripts')
<script>
document.addEventListener('DOMContentLoaded', () => {
  if (window.NHTracker) {
    window.NHTracker.track('product_view', { target: @json($product['slug']) });
  }
});
</script>
@endpush
