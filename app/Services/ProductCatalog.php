<?php

namespace App\Services;

class ProductCatalog
{
    /** @return array<string, array<string, mixed>> */
    public static function all(): array
    {
        return [
            'breast-toning' => [
                'slug' => 'breast-toning',
                'name' => 'Joy Nature Herbss Breast Toning Lotion',
                'shortName' => 'Breast Toning',
                'tagline' => 'Firm. Lift. Nourish.',
                'subtitle' => 'Breast Toning Lotion · 100 ml (3.38 fl oz)',
                'image' => 'img/products/breast-toning.png',
                'description' => 'Helps enlarge breast size and supports a more lifted and contoured look. Formulated to help firm, lift, and nourish the skin — suitable for all skin types.',
                'price' => 899,
                'originalPrice' => 1299,
                'badge' => '100 ml · All skin types',
                'netWeight' => '100 ml (3.38 fl oz)',
                'warnings' => [
                    'Avoid contact with the eyes.',
                    'Perform a patch test before use, especially if you have sensitive skin or allergies.',
                    'Discontinue use if irritation or itching occurs.',
                    'Keep out of reach of children.',
                ],
                'accent' => [
                    'primary' => '#C45B7A',
                    'secondary' => '#E8A0B5',
                    'lid' => '#C9A35A',
                    'glow' => '#F2B8C8',
                    'soft' => '#FFF0F4',
                    'bg' => '#FFE4EC',
                    'text' => '#8E3A55',
                ],
                'emoji' => '🌿',
                'heroStat' => [
                    ['value' => 'Firm & lift', 'label' => 'nourishing care'],
                    ['value' => 'All skin', 'label' => 'types suitable'],
                    ['value' => '100 ml', 'label' => 'net volume'],
                ],
                'benefits' => [
                    ['title' => 'Helps enlarge breast size', 'description' => 'Supports a fuller-looking bust with consistent twice-daily massage.', 'icon' => '✨'],
                    ['title' => 'Lifted & contoured', 'description' => 'Supports a more lifted and contoured look with upward circular application.', 'icon' => '⬆️'],
                    ['title' => 'Firm & nourish', 'description' => 'Helps firm, lift, and nourish the skin for a smoother feel.', 'icon' => '💧'],
                    ['title' => 'Softer texture', 'description' => 'Deeply moisturizes, improves elasticity, and helps maintain hydration.', 'icon' => '🧈'],
                ],
                'ingredients' => [
                    ['name' => 'Shea Butter', 'benefit' => 'Rich emollient for soft, nourished skin', 'emoji' => '🧈'],
                    ['name' => 'Niacinamide', 'benefit' => 'Supports smoother-looking skin texture', 'emoji' => '✨'],
                    ['name' => 'Almond Oil', 'benefit' => 'Lightweight nourishment and softness', 'emoji' => '🌰'],
                    ['name' => 'Jojoba Oil', 'benefit' => 'Helps balance and condition the skin', 'emoji' => '🟡'],
                    ['name' => 'Peptide Complex', 'benefit' => 'Palmitoyl Tripeptide-1 & Tetrapeptide-7', 'emoji' => '🔬'],
                    ['name' => 'Vitamin E', 'benefit' => 'Tocopheryl Acetate antioxidant care', 'emoji' => '💛'],
                    ['name' => 'Acmella Oleracea', 'benefit' => 'Botanical extract for toning feel', 'emoji' => '🌿'],
                    ['name' => 'Neem Oil', 'benefit' => 'Traditional botanical skin care oil', 'emoji' => '🍃'],
                ],
                'ingredientsFull' => [
                    'DM Water',
                    'Glycerin',
                    'Caprylic Alcohol',
                    'Polysorbate',
                    'Capric Alcohol',
                    'Polyethylene',
                    'Propanediol',
                    'Neem Oil',
                    'Almond Oil',
                    'Butter',
                    'Sweet Almond Oil',
                    'Sodium Cocoyl Glutamate',
                    'Cetyl Alcohol',
                    'Shea Butter',
                    'Glyceryl Alcohol',
                    'Phenoxyethanol',
                    'Tocopheryl Acetate (Vitamin E)',
                    'Ethylhexylglycerin',
                    'Cumin Seed Extract',
                    'Acmella Oleracea Extract',
                    'Niacinamide',
                    'Panthenol',
                    'Palmitoyl Tripeptide-1',
                    'Palmitoyl Tetrapeptide-7',
                    'Fragrance',
                ],
                'steps' => [
                    ['title' => 'Apply', 'description' => 'Massage the lotion gently onto the breast area.'],
                    ['title' => 'Massage', 'description' => 'Apply using upward circular motions until absorbed.'],
                    ['title' => 'Twice daily', 'description' => 'Use twice daily for best results — morning and night.'],
                    ['title' => 'Patch test', 'description' => 'Perform a patch test before first use, especially on sensitive skin.'],
                ],
                'beforeAfter' => [
                    ['before' => 'Less defined contour & dryness', 'after' => 'More lifted, nourished, contoured look', 'metric' => 'Lift & firm'],
                    ['before' => 'Uneven, less elastic feel', 'after' => 'Softer, smoother, hydrated skin', 'metric' => 'Texture & hydration'],
                ],
                'reviews' => [
                    ['name' => 'Aisha M.', 'location' => 'Mumbai', 'rating' => 5, 'text' => 'After consistent use my skin feels firmer and softer. The lotion absorbs well with upward massage.', 'weeks' => '7 weeks'],
                    ['name' => 'Priya R.', 'location' => 'Bengaluru', 'rating' => 5, 'text' => 'Shea butter and almond oil feel nourishing. Seeing a more contoured look over weeks.', 'weeks' => '5 weeks'],
                    ['name' => 'Sneha K.', 'location' => 'Delhi', 'rating' => 4, 'text' => 'Good hydration and elasticity improving slowly. Twice daily use is key.', 'weeks' => '6 weeks'],
                ],
                'faqs' => [
                    ['q' => 'How do I use Joy Nature Herbss Breast Toning Lotion?', 'a' => 'Massage the lotion gently onto the breast area using upward circular motions until absorbed. Use twice daily for best results.'],
                    ['q' => 'Is it suitable for all skin types?', 'a' => 'Yes — it is suitable for all skin types. Perform a patch test before use if you have sensitive skin or allergies.'],
                    ['q' => 'What is the net volume?', 'a' => 'Each bottle is 100 ml (3.38 fl oz).'],
                    ['q' => 'Any cautions?', 'a' => 'Avoid contact with the eyes. Discontinue use if irritation or itching occurs. Keep out of reach of children.'],
                ],
            ],
            'stretch-mark' => [
                'slug' => 'stretch-mark',
                'name' => 'Joy Nature Herbss – Stretch Marks Cream',
                'shortName' => 'Stretch Marks',
                'tagline' => 'From Nature to Health',
                'subtitle' => 'Stretch Marks Cream · 50 g / 1.76 oz',
                'image' => 'img/products/stretch-mark.png',
                'description' => 'Helps reduce stretch marks while moisturizing the skin, smoothing texture, and enhancing softness. Suitable for all skin types — enriched with shea butter, sweet almond oil, grape seed oil, and glycerin.',
                'price' => 799,
                'originalPrice' => 1199,
                'badge' => '50 g · All skin types',
                'netWeight' => '50 g / 1.76 oz',
                'warnings' => [
                    'Avoid contact with eyes.',
                    'Keep out of reach of children.',
                ],
                'accent' => [
                    'primary' => '#3F6B3A',
                    'secondary' => '#C9A35A',
                    'lid' => '#C9A35A',
                    'glow' => '#A8C99A',
                    'soft' => '#F4F0E4',
                    'bg' => '#EAE4D2',
                    'text' => '#4A3A22',
                ],
                'emoji' => '🌹',
                'heroStat' => [
                    ['value' => 'Reduce marks', 'label' => 'helps fade appearance'],
                    ['value' => 'All skin', 'label' => 'types suitable'],
                    ['value' => '50 g', 'label' => 'net weight'],
                ],
                'benefits' => [
                    ['title' => 'Helps reduce stretch marks', 'description' => 'Supports fading the look of stretch marks with consistent twice-daily care.', 'icon' => '✨'],
                    ['title' => 'Moisturizes deeply', 'description' => 'Aids in moisturizing and nourishing the skin for lasting softness.', 'icon' => '💧'],
                    ['title' => 'Smoother texture', 'description' => 'Helps improve skin smoothness, texture, and a healthier-looking glow.', 'icon' => '🌸'],
                    ['title' => 'Barrier support', 'description' => 'Ceramides and essential lipids help keep skin soft, supple, and resilient.', 'icon' => '🛡️'],
                ],
                'ingredients' => [
                    ['name' => 'Shea Butter', 'benefit' => 'Butyrospermum Parkii — rich moisturization', 'emoji' => '🧈'],
                    ['name' => 'Sweet Almond Oil', 'benefit' => 'Prunus Amygdalus Dulcis — softens skin', 'emoji' => '🌰'],
                    ['name' => 'Grape Seed Oil', 'benefit' => 'Lightweight nourishment for smoother feel', 'emoji' => '🍇'],
                    ['name' => 'Glycerin', 'benefit' => 'Helps maintain skin hydration', 'emoji' => '💧'],
                    ['name' => 'Rosehip Oil', 'benefit' => 'Rosa Canina Fruit Oil for renewal care', 'emoji' => '🌹'],
                    ['name' => 'Ceramide Complex', 'benefit' => 'Ceramide EOP, NP & AP for barrier support', 'emoji' => '🛡️'],
                    ['name' => 'Vitamin E', 'benefit' => 'Tocopheryl Acetate antioxidant care', 'emoji' => '💛'],
                    ['name' => 'Olive Fruit Oil', 'benefit' => 'Olea Europaea — nourishing lipids', 'emoji' => '🫒'],
                ],
                'ingredientsFull' => [
                    'DM Water',
                    'Butyrospermum Parkii (Shea Butter)',
                    'Prunus Amygdalus Dulcis (Sweet Almond) Oil',
                    'Rosa Canina Fruit Oil',
                    'Glycerin',
                    'Cetyl Alcohol',
                    'Polysorbate 60',
                    'Ethylhexylglycerin',
                    'Tocopheryl Acetate (Vitamin E)',
                    'Phenoxyethanol',
                    'Citrus Limon (Lemon) Peel Oil',
                    'Olea Europaea (Olive) Fruit Oil',
                    'Carbomer',
                    'Sodium Hydroxide',
                    'Ceramide EOP',
                    'Ceramide NP',
                    'Cholesterol',
                    'Ceramide AP',
                ],
                'steps' => [
                    ['title' => 'Prep skin', 'description' => 'Apply a small amount to clean, slightly damp skin.'],
                    ['title' => 'Massage', 'description' => 'Massage gently in circular motions until fully absorbed.'],
                    ['title' => 'Target areas', 'description' => 'Use on abdomen, thighs, hips, breasts, arms, knees, hands, and feet.'],
                    ['title' => 'Twice daily', 'description' => 'For best results, apply twice daily.'],
                ],
                'beforeAfter' => [
                    ['before' => 'Visible stretch marks & dry texture', 'after' => 'Smoother, softer, more nourished skin', 'metric' => 'Before → After'],
                    ['before' => 'Uneven, less supple feel', 'after' => 'Healthier-looking, radiant softness', 'metric' => 'Texture & glow'],
                ],
                'reviews' => [
                    ['name' => 'Riya S.', 'location' => 'Pune', 'rating' => 5, 'text' => 'Post-pregnancy marks look softer by week 6. Shea butter and almond oil feel so nourishing.', 'weeks' => '8 weeks'],
                    ['name' => 'Megha T.', 'location' => 'Jaipur', 'rating' => 4, 'text' => 'Older marks fade slowly but texture has improved a lot. Using twice daily on thighs and tummy.', 'weeks' => '7 weeks'],
                    ['name' => 'Divya N.', 'location' => 'Chennai', 'rating' => 5, 'text' => 'Gentle on skin, lovely softness. Ceramide formula feels barrier-friendly.', 'weeks' => '9 weeks'],
                ],
                'faqs' => [
                    ['q' => 'How do I use Joy Nature Herbss Stretch Marks Cream?', 'a' => 'Apply a small amount to clean, slightly damp skin. Massage gently in circular motions until fully absorbed. Use twice daily for best results.'],
                    ['q' => 'Where can I apply it?', 'a' => 'On areas prone to stretch marks such as the abdomen, thighs, hips, breasts, arms, knees, hands, and feet.'],
                    ['q' => 'Is it suitable for all skin types?', 'a' => 'Yes — it is suitable for all skin types.'],
                    ['q' => 'Any warnings?', 'a' => 'Avoid contact with eyes and keep out of reach of children.'],
                ],
            ],
            'vaginal-tightening' => [
                'slug' => 'vaginal-tightening',
                'name' => 'Joy Nature Herbss V Tightening Cream',
                'shortName' => 'V Tightening',
                'tagline' => 'Advance Tightening Formula',
                'subtitle' => 'V Tightening Cream · 50 g / 1.76 oz',
                'image' => 'img/products/vaginal-tightening.png',
                'description' => 'An advanced tightening formula that helps in V-tightening, reduces pigmentation, and improves the appearance of skin firmness. Provides a temporary tightening sensation for enhanced intimate comfort.',
                'price' => 899,
                'originalPrice' => 1299,
                'badge' => '50 g Advance Formula',
                'netWeight' => '50 g / 1.76 oz',
                'packNote' => 'Natural ingredients may cause slight variations in color and texture, but this does not affect the efficacy of the product.',
                'warnings' => [
                    'Avoid direct contact with children.',
                    'Keep the product out of reach of children.',
                ],
                'accent' => [
                    'primary' => '#2F6B3C',
                    'secondary' => '#6B9E6F',
                    'lid' => '#C9A35A',
                    'glow' => '#9BC59A',
                    'soft' => '#F1F8F2',
                    'bg' => '#DCEFDE',
                    'text' => '#1F4A2A',
                ],
                'emoji' => '🌷',
                'heroStat' => [
                    ['value' => 'V-tightening', 'label' => 'advanced support'],
                    ['value' => 'Pigmentation', 'label' => 'helps reduce appearance'],
                    ['value' => '50 g', 'label' => 'net weight'],
                ],
                'benefits' => [
                    ['title' => 'Helps in V-tightening', 'description' => 'Advance tightening formula designed to support a firmer, more toned intimate feel.', 'icon' => '✨'],
                    ['title' => 'Reduces pigmentation', 'description' => 'Helps improve the look of uneven tone for a more refined appearance.', 'icon' => '🌸'],
                    ['title' => 'Skin firmness', 'description' => 'Helps improve the appearance of skin firmness with peptides, collagen and ceramides.', 'icon' => '💪'],
                    ['title' => 'Intimate comfort', 'description' => 'Provides a temporary tightening sensation for enhanced intimate comfort.', 'icon' => '🕊️'],
                ],
                'ingredients' => [
                    ['name' => 'Niacinamide', 'benefit' => 'Supports even-looking tone and barrier care', 'emoji' => '✨'],
                    ['name' => 'Aloe Barbadensis', 'benefit' => 'Soothes and comforts delicate skin', 'emoji' => '🌵'],
                    ['name' => 'Witch Hazel Extract', 'benefit' => 'Natural astringent for a fresher feel', 'emoji' => '🌿'],
                    ['name' => 'Sodium Hyaluronate', 'benefit' => 'Deep hydration and plump softness', 'emoji' => '💧'],
                    ['name' => 'Hydrolyzed Collagen', 'benefit' => 'Supports the look of firmness', 'emoji' => '🧬'],
                    ['name' => 'Peptide Complex', 'benefit' => 'Acetyl Hexapeptide-8, Tripeptides & Hexapeptide-9', 'emoji' => '🔬'],
                    ['name' => 'Ceramide Complex', 'benefit' => 'Ceramide NP, AP & EOP for barrier support', 'emoji' => '🛡️'],
                    ['name' => 'Vitamin E', 'benefit' => 'Tocopheryl Acetate antioxidant care', 'emoji' => '💛'],
                ],
                'ingredientsFull' => [
                    'DM Water',
                    'Cyclopentasiloxane and Dimethiconol',
                    'Isopropyl Myristate',
                    'Glyceryl Stearate',
                    'PEG-100 Stearate',
                    'Glycerin',
                    'Stearic Acid',
                    'Niacinamide',
                    'Aloe Barbadensis Leaf Extract',
                    'Hamamelis Virginiana (Witch Hazel) Extract',
                    'Cetyl Alcohol',
                    'Sodium Hyaluronate',
                    'Hydrolyzed Collagen',
                    'Butylene Glycol',
                    'Acetyl Hexapeptide-8',
                    'Palmitoyl Tripeptide-1',
                    'Palmitoyl Pentapeptide-4',
                    'Copper Tripeptide-1',
                    'Hexapeptide-9',
                    'Pentylene Glycol',
                    'Panthenol',
                    'Phenoxyethanol',
                    'Ethylhexylglycerin',
                    'Carbomer',
                    'Ceramide NP',
                    'Ceramide AP',
                    'Ceramide EOP',
                    'Phytosphingosine',
                    'Cholesterol',
                    'Sodium Lauroyl Lactylate',
                    'Xanthan Gum',
                    'Tocopheryl Acetate (Vitamin E)',
                    'Disodium EDTA',
                    'Allantoin',
                ],
                'steps' => [
                    ['title' => 'Prepare', 'description' => 'Wash hands thoroughly before application.'],
                    ['title' => 'Apply', 'description' => 'Apply a pea-sized amount to the inner vaginal walls.'],
                    ['title' => 'Massage', 'description' => 'Massage gently until absorbed.'],
                    ['title' => 'Store safely', 'description' => 'Keep out of reach of children after use.'],
                ],
                'beforeAfter' => [
                    ['before' => 'Loss of tone & confidence', 'after' => 'Temporary tightening sensation & comfort', 'metric' => 'Firmness feel'],
                    ['before' => 'Uneven-looking pigmentation', 'after' => 'More even-looking intimate skin tone', 'metric' => 'Tone support'],
                ],
                'reviews' => [
                    ['name' => 'Verified User', 'location' => 'Kolkata', 'rating' => 5, 'text' => 'Discreet packaging and a gentle cream. Noticed a tightening feel and more comfort within weeks.', 'weeks' => '4 weeks'],
                    ['name' => 'Verified User', 'location' => 'Hyderabad', 'rating' => 4, 'text' => 'Texture feels premium. Pigmentation looks a bit more even with consistent use.', 'weeks' => '5 weeks'],
                    ['name' => 'Verified User', 'location' => 'Ahmedabad', 'rating' => 5, 'text' => 'Peptide formula feels advanced. Using as directed — confident and comfortable.', 'weeks' => '6 weeks'],
                ],
                'faqs' => [
                    ['q' => 'How should I use Joy Nature Herbss V Tightening Cream?', 'a' => 'Apply a pea-sized amount to the inner vaginal walls and massage gently. Use as directed on the packaging.'],
                    ['q' => 'Why does the cream color vary slightly?', 'a' => 'Natural ingredients may cause slight variations in color and texture, but this does not affect the efficacy of the product.'],
                    ['q' => 'Any safety warnings?', 'a' => 'Avoid direct contact with children and keep the product out of reach of children. Discontinue use if irritation occurs.'],
                    ['q' => 'What is the net weight?', 'a' => 'Each pack is 50 g / 1.76 oz.'],
                ],
            ],
        ];
    }

    /** @return list<array<string, mixed>> */
    public static function list(): array
    {
        return array_values(self::all());
    }

    /** @return array<string, mixed>|null */
    public static function find(string $slug): ?array
    {
        return self::all()[$slug] ?? null;
    }

    public static function savePercent(array $product): int
    {
        if (($product['originalPrice'] ?? 0) <= 0) {
            return 0;
        }

        return (int) round((1 - ($product['price'] / $product['originalPrice'])) * 100);
    }
}
