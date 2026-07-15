@extends('layouts.app')

@section('page', 'faq')
@section('title', 'Joy Nature Herbss FAQ | Ingredients, Usage & Product Questions')
@section('description', 'Answers about Joy Nature Herbss Breast Toning Lotion, Stretch Marks Cream, and V Tightening Cream — usage frequency, skin types, ingredients, and safety cautions.')
@section('keywords', 'joy nature herbss faq, stretch marks cream questions, breast toning lotion how often')
@section('canonical', route('faq'))

@push('jsonld')
<script type="application/ld+json">
{!! json_encode([
    '@context' => 'https://schema.org',
    '@type' => 'FAQPage',
    'mainEntity' => collect($faqs)->map(fn ($f) => [
        '@type' => 'Question',
        'name' => $f['q'],
        'acceptedAnswer' => ['@type' => 'Answer', 'text' => $f['a']],
    ])->values()->all(),
], JSON_UNESCAPED_SLASHES|JSON_UNESCAPED_UNICODE) !!}
</script>
@endpush

@section('content')
<section class="py-5">
    <div class="container" style="max-width:860px;">
        <nav class="small text-muted mb-3" aria-label="Breadcrumb">
            <a href="{{ route('home') }}" class="text-muted text-decoration-none">Home</a> / FAQ
        </nav>
        <h1 class="section-title mb-3 reveal">Frequently asked questions</h1>
        <p class="text-muted mb-4 reveal">Clear answers for Joy Nature Herbss shoppers. For product-specific FAQs, open each product page.</p>

        <div class="accordion reveal" id="siteFaq">
            @foreach($faqs as $i => $faq)
                <div class="accordion-item border-0 mb-2 soft-panel overflow-hidden">
                    <h2 class="accordion-header">
                        <button class="accordion-button {{ $i ? 'collapsed' : '' }}" type="button" data-bs-toggle="collapse" data-bs-target="#sf{{ $i }}">
                            {{ $faq['q'] }}
                        </button>
                    </h2>
                    <div id="sf{{ $i }}" class="accordion-collapse collapse {{ $i ? '' : 'show' }}" data-bs-parent="#siteFaq">
                        <div class="accordion-body text-muted">{{ $faq['a'] }}</div>
                    </div>
                </div>
            @endforeach
        </div>

        <div class="soft-panel p-4 mt-4 reveal">
            <h2 class="h5 font-serif mb-2">Still deciding?</h2>
            <p class="small text-muted mb-3">Compare formulas on product pages or send an enquiry.</p>
            <div class="d-flex flex-wrap gap-2">
                @foreach($products as $p)
                    <a href="{{ route('product', $p['slug']) }}" class="btn btn-sm btn-outline-forest rounded-pill">{{ $p['shortName'] }}</a>
                @endforeach
                <a href="{{ route('contact') }}" class="btn btn-sm btn-forest rounded-pill">Contact</a>
            </div>
        </div>
    </div>
</section>
@endsection
