@extends('layouts.app')

@section('page', 'contact')
@section('title', 'Contact Joy Nature Herbss | Product Enquiries & Support')
@section('description', 'Contact Joy Nature Herbss for Breast Toning Lotion, Stretch Marks Cream, or V Tightening Cream enquiries. Email contact@natureherbss.com or call +91 98480 00021.')
@section('keywords', 'contact Joy Nature Herbss, joy nature herbss support, buy breast toning lotion enquiry')
@section('canonical', route('contact'))

@section('content')
<section class="py-5">
    <div class="container">
        <nav class="small text-muted mb-3" aria-label="Breadcrumb">
            <a href="{{ route('home') }}" class="text-muted text-decoration-none">Home</a> / Contact
        </nav>
        <div class="row g-4">
            <div class="col-lg-6 reveal">
                <h1 class="section-title mb-3">Contact Joy Nature Herbss</h1>
                <p class="text-muted">Questions about ingredients, directions, bulk enquiries, or which formula fits your ritual? Reach our care team or open a product page to submit a discreet enquiry form.</p>
                <ul class="list-unstyled text-muted">
                    <li class="mb-2">📧 <a href="mailto:contact@natureherbss.com">contact@natureherbss.com</a></li>
                    <li class="mb-2">📞 <a href="tel:+919848000021">+91 98480 00021</a></li>
                    <li class="mb-2">📚 <a href="{{ route('resources') }}">Browse care guides</a></li>
                    <li class="mb-2">❓ <a href="{{ route('faq') }}">Read FAQs</a></li>
                </ul>
            </div>
            <div class="col-lg-6 reveal">
                <div class="soft-panel p-4 shadow-soft">
                    <h2 class="h5 font-serif mb-3">Enquire about a product</h2>
                    <p class="small text-muted">Choose a formula to open its enquiry form with product context already selected.</p>
                    <div class="d-grid gap-2">
                        @foreach($products as $p)
                            <a href="{{ route('product', $p['slug']) }}#lead" class="btn btn-outline-forest rounded-pill text-start">
                                {{ $p['emoji'] }} {{ $p['name'] }}
                            </a>
                        @endforeach
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>
@endsection
