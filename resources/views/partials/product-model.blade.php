@php
    $accent = $accent ?? ['primary'=>'#2F5D43','secondary'=>'#6B8E7F','lid'=>'#C9A35A','glow'=>'#8BA888','soft'=>'#E8F0E5'];
    $chips = $chips ?? [];
    $slug = $slug ?? 'breast-toning';
    $name = $name ?? 'Joy Nature Herbss';
    $image = $image ?? asset('img/products/'.$slug.'.png');
    $zoomable = $zoomable ?? false;
@endphp
<div class="model-stage product-shot {{ $zoomable ? 'product-shot-zoomable' : '' }} animate-float-slow"
     style="--shot-soft: {{ $accent['soft'] ?? '#E8F0E5' }}; --shot-glow: {{ $accent['glow'] ?? '#8BA888' }}; --shot-primary: {{ $accent['primary'] ?? '#2F5D43' }};">
    @if($zoomable)
        <button type="button"
                class="product-shot-trigger"
                data-zoom-image="{{ $image }}"
                data-zoom-alt="{{ $name }}"
                aria-label="Zoom {{ $name }} image">
            <img class="product-shot-img" src="{{ $image }}" alt="{{ $name }}" width="480" height="480" loading="lazy">
            <span class="product-zoom-hint">Zoom</span>
        </button>
    @else
        <img class="product-shot-img" src="{{ $image }}" alt="{{ $name }}" width="480" height="480" loading="lazy">
    @endif
    @foreach($chips as $i => $chip)
        <div class="float-chip glass shadow-soft"
             style="{{ $i === 0 ? 'top:10%;left:3%;' : ($i === 1 ? 'top:26%;right:2%;' : 'bottom:12%;left:6%;') }}">
            {{ $chip['value'] }} <span class="fw-normal text-muted">{{ $chip['label'] ?? '' }}</span>
        </div>
    @endforeach
</div>
