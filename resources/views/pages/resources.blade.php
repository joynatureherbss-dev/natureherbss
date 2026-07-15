@extends('layouts.app')

@section('page', 'resources')
@section('title', 'Joy Nature Herbss Resources | Breast Toning, Stretch Marks & Intimate Care Guides')
@section('description', 'Free Joy Nature Herbss care guides: how to use Breast Toning Lotion, Stretch Marks Cream before & after routines, V Tightening Cream tips, and an ingredient dictionary.')
@section('keywords', 'joy nature herbss blog, stretch marks cream guide, breast toning lotion how to, v tightening cream tips')
@section('canonical', route('resources'))

@section('content')
<section class="py-5">
    <div class="container">
        <nav class="small text-muted mb-3" aria-label="Breadcrumb">
            <a href="{{ route('home') }}" class="text-muted text-decoration-none">Home</a> / Resources
        </nav>
        <div class="mb-4 reveal" style="max-width:720px;">
            <h1 class="section-title mb-3">Joy Nature Herbss care guides & resources</h1>
            <p class="text-muted">Practical, product-linked articles written for shoppers who want routines, ingredient clarity, and realistic expectations — optimised for search and easy reading.</p>
        </div>

        <div class="row g-4">
            @foreach($guides as $guide)
                <div class="col-md-6 reveal">
                    <article class="soft-panel p-4 h-100 shadow-soft">
                        <div class="small text-muted mb-2">{{ $guide['readMinutes'] }} min read
                            @if(!empty($guide['productSlug']))
                                · <a href="{{ route('product', $guide['productSlug']) }}">Related product</a>
                            @endif
                        </div>
                        <h2 class="h4 font-serif"><a class="text-decoration-none text-dark" href="{{ route('resource.show', $guide['slug']) }}">{{ $guide['title'] }}</a></h2>
                        <p class="text-muted">{{ $guide['excerpt'] }}</p>
                        <a href="{{ route('resource.show', $guide['slug']) }}" class="btn btn-sm btn-outline-forest rounded-pill">Read article</a>
                    </article>
                </div>
            @endforeach
        </div>

        <div class="soft-panel p-4 mt-5 reveal">
            <h2 class="h5 font-serif mb-2">Explore products next</h2>
            <div class="d-flex flex-wrap gap-2">
                @foreach($products as $p)
                    <a href="{{ route('product', $p['slug']) }}" class="btn btn-sm btn-outline-forest rounded-pill">{{ $p['shortName'] }}</a>
                @endforeach
            </div>
        </div>
    </div>
</section>
@endsection
