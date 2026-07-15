@extends('layouts.app')

@section('page', 'about')
@section('title', 'About Joy Nature Herbss | Botanical Body Care Brand Story')
@section('description', 'Learn about Joy Nature Herbss — botanical body care for breast toning, stretch marks, and V tightening. Transparent ingredients, clear directions, and education-first shopping.')
@section('keywords', 'about Joy Nature Herbss, botanical body care brand, joy nature herbss India')
@section('canonical', route('about'))

@section('content')
<section class="py-5">
    <div class="container" style="max-width:900px;">
        <nav class="small text-muted mb-3" aria-label="Breadcrumb">
            <a href="{{ route('home') }}" class="text-muted text-decoration-none">Home</a> / About
        </nav>
        <h1 class="section-title mb-3 reveal">About Joy Nature Herbss</h1>
        <p class="lead text-muted reveal">From Nature to Health — we craft focused body-care formulas and publish the same claims, ingredients, and directions you see on the pack.</p>

        <div class="content-prose reveal">
            <h2 class="h4 font-serif mt-4">Our promise</h2>
            <p class="text-muted">Joy Nature Herbss exists to make botanical body care easier to understand. Whether you are exploring <a href="{{ route('product', 'breast-toning') }}">Breast Toning Lotion</a>, <a href="{{ route('product', 'stretch-mark') }}">Stretch Marks Cream</a>, or <a href="{{ route('product', 'vaginal-tightening') }}">V Tightening Cream</a>, you will find net sizes, highlighted actives, full ingredient panels, cautions, and practical how-to steps on every product page.</p>

            <h2 class="h4 font-serif mt-4">What we focus on</h2>
            <ul class="text-muted">
                <li>Breast contour care that helps firm, lift, and nourish</li>
                <li>Stretch mark–prone skin support with moisturising oils and ceramides</li>
                <li>Intimate comfort with an advance tightening formula</li>
                <li>Education through <a href="{{ route('resources') }}">guides</a> and <a href="{{ route('faq') }}">FAQs</a></li>
            </ul>

            <h2 class="h4 font-serif mt-4">Responsible expectations</h2>
            <p class="text-muted">Our website content is for cosmetic education and shopping guidance. Individual results vary with consistency, skin type, and lifestyle. Joy Nature Herbss products are not medical treatments — consult a healthcare professional for clinical concerns.</p>
        </div>

        <div class="d-flex flex-wrap gap-2 mt-4 reveal">
            <a href="{{ route('home') }}#products" class="btn btn-forest rounded-pill">Shop products</a>
            <a href="{{ route('contact') }}" class="btn btn-outline-forest rounded-pill">Contact us</a>
        </div>
    </div>
</section>
@endsection
