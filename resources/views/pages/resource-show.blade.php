@extends('layouts.app')

@section('page', 'resources')
@section('title', $guide['title'].' | Joy Nature Herbss')
@section('description', $guide['excerpt'])
@section('keywords', $guide['keywords'])
@section('canonical', route('resource.show', $guide['slug']))
@section('og_type', 'article')

@push('jsonld')
<script type="application/ld+json">
{!! json_encode([
    '@context' => 'https://schema.org',
    '@type' => 'Article',
    'headline' => $guide['title'],
    'description' => $guide['excerpt'],
    'author' => ['@type' => 'Organization', 'name' => 'Joy Nature Herbss'],
    'publisher' => ['@type' => 'Organization', 'name' => 'Joy Nature Herbss', 'url' => url('/')],
    'mainEntityOfPage' => route('resource.show', $guide['slug']),
], JSON_UNESCAPED_SLASHES|JSON_UNESCAPED_UNICODE) !!}
</script>
@endpush

@section('content')
<article class="py-5">
    <div class="container">
        <div class="row g-4">
            <div class="col-lg-8">
                <nav class="small text-muted mb-3" aria-label="Breadcrumb">
                    <a href="{{ route('home') }}" class="text-muted text-decoration-none">Home</a> /
                    <a href="{{ route('resources') }}" class="text-muted text-decoration-none">Resources</a> /
                    <span>{{ \Illuminate\Support\Str::limit($guide['title'], 42) }}</span>
                </nav>
                <h1 class="section-title mb-3 reveal">{{ $guide['title'] }}</h1>
                <p class="lead text-muted reveal">{{ $guide['excerpt'] }}</p>
                <p class="small text-muted reveal">{{ $guide['readMinutes'] }} minute read · Joy Nature Herbss editorial</p>

                <div class="content-prose mt-4">
                    @foreach($guide['sections'] as $section)
                        <section class="mb-4 reveal">
                            <h2 class="h4 font-serif">{{ $section['h'] }}</h2>
                            <p class="text-muted">{{ $section['p'] }}</p>
                        </section>
                    @endforeach
                </div>

                @if($product)
                    <div class="soft-panel p-4 mt-4 reveal" style="background:{{ $product['accent']['soft'] }};">
                        <h2 class="h5 font-serif">Shop {{ $product['name'] }}</h2>
                        <p class="small text-muted mb-3">{{ $product['description'] }}</p>
                        <a href="{{ route('product', $product['slug']) }}" class="btn btn-forest btn-sm rounded-pill">View product details</a>
                    </div>
                @endif
            </div>
            <aside class="col-lg-4">
                <div class="soft-panel p-3 sticky-top reveal" style="top:5.5rem;">
                    <h2 class="h6 font-serif mb-3">More resources</h2>
                    <ul class="list-unstyled small mb-4">
                        @foreach(array_slice($moreGuides, 0, 4) as $item)
                            <li class="mb-3">
                                <a class="text-decoration-none" href="{{ route('resource.show', $item['slug']) }}">{{ $item['title'] }}</a>
                            </li>
                        @endforeach
                    </ul>
                    <h2 class="h6 font-serif mb-2">Products</h2>
                    @foreach($products as $p)
                        <a class="d-block small mb-2" href="{{ route('product', $p['slug']) }}">{{ $p['shortName'] }}</a>
                    @endforeach
                </div>
            </aside>
        </div>
    </div>
</article>
@endsection
