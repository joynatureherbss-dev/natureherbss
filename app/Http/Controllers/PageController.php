<?php

namespace App\Http\Controllers;

use App\Services\ContentLibrary;
use App\Services\ProductCatalog;
use Illuminate\Http\Response;
use Illuminate\View\View;

class PageController extends Controller
{
    public function home(): View
    {
        return view('pages.home', [
            'products' => ProductCatalog::list(),
            'guides' => ContentLibrary::guides(),
            'faqs' => ContentLibrary::siteFaqs(),
            'active' => 'home',
        ]);
    }

    public function product(string $slug): View
    {
        $product = ProductCatalog::find($slug);
        abort_unless($product, 404);

        $related = array_values(array_filter(
            ProductCatalog::list(),
            fn (array $item) => $item['slug'] !== $slug
        ));

        $guides = array_values(array_filter(
            ContentLibrary::guides(),
            fn (array $g) => ($g['productSlug'] ?? null) === $slug || $g['productSlug'] === null
        ));

        return view('pages.product', [
            'product' => $product,
            'products' => ProductCatalog::list(),
            'related' => $related,
            'guides' => array_slice($guides, 0, 3),
            'savePercent' => ProductCatalog::savePercent($product),
            'active' => $slug,
        ]);
    }

    public function about(): View
    {
        return view('pages.about', [
            'products' => ProductCatalog::list(),
            'active' => 'about',
        ]);
    }

    public function resources(): View
    {
        return view('pages.resources', [
            'products' => ProductCatalog::list(),
            'guides' => ContentLibrary::guides(),
            'active' => 'resources',
        ]);
    }

    public function resource(string $slug): View
    {
        $guide = ContentLibrary::guide($slug);
        abort_unless($guide, 404);

        $product = ! empty($guide['productSlug'])
            ? ProductCatalog::find($guide['productSlug'])
            : null;

        return view('pages.resource-show', [
            'products' => ProductCatalog::list(),
            'guide' => $guide,
            'product' => $product,
            'moreGuides' => array_values(array_filter(
                ContentLibrary::guides(),
                fn (array $g) => $g['slug'] !== $slug
            )),
            'active' => 'resources',
        ]);
    }

    public function faq(): View
    {
        return view('pages.faq', [
            'products' => ProductCatalog::list(),
            'faqs' => ContentLibrary::siteFaqs(),
            'active' => 'faq',
        ]);
    }

    public function contact(): View
    {
        return view('pages.contact', [
            'products' => ProductCatalog::list(),
            'active' => 'contact',
        ]);
    }

    public function robots(): Response
    {
        $body = implode("\n", [
            'User-agent: *',
            'Allow: /',
            'Disallow: /api/',
            '',
            'Sitemap: '.url('/sitemap.xml'),
            '',
        ]);

        return response($body, 200)->header('Content-Type', 'text/plain; charset=UTF-8');
    }

    public function sitemap(): Response
    {
        $urls = [
            ['loc' => route('home'), 'priority' => '1.0', 'changefreq' => 'weekly'],
            ['loc' => route('about'), 'priority' => '0.8', 'changefreq' => 'monthly'],
            ['loc' => route('resources'), 'priority' => '0.9', 'changefreq' => 'weekly'],
            ['loc' => route('faq'), 'priority' => '0.8', 'changefreq' => 'monthly'],
            ['loc' => route('contact'), 'priority' => '0.7', 'changefreq' => 'monthly'],
        ];

        foreach (ProductCatalog::list() as $product) {
            $urls[] = [
                'loc' => route('product', $product['slug']),
                'priority' => '0.95',
                'changefreq' => 'weekly',
            ];
        }

        foreach (ContentLibrary::guides() as $guide) {
            $urls[] = [
                'loc' => route('resource.show', $guide['slug']),
                'priority' => '0.85',
                'changefreq' => 'monthly',
            ];
        }

        $xml = '<?xml version="1.0" encoding="UTF-8"?>'."\n";
        $xml .= '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'."\n";
        foreach ($urls as $u) {
            $xml .= '  <url>'."\n";
            $xml .= '    <loc>'.e($u['loc']).'</loc>'."\n";
            $xml .= '    <changefreq>'.$u['changefreq'].'</changefreq>'."\n";
            $xml .= '    <priority>'.$u['priority'].'</priority>'."\n";
            $xml .= '  </url>'."\n";
        }
        $xml .= '</urlset>';

        return response($xml, 200)->header('Content-Type', 'application/xml; charset=UTF-8');
    }
}
