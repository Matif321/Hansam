import Hensam1 from "../assets/Images/Hensam1.png";
import Hensam2 from "../assets/Images/Hensam2.png";
import Hensam3 from "../assets/Images/Hensam3.png";
const  HairOil = `
<h2>Hensam – Elixir Royale Hair Oil</h2>

<p><strong>Korean Herbal Traditional Oil</strong></p>

<p>Discover the royal secret of healthy, beautiful hair with <strong>Hensam Elixir Royale</strong>, a luxurious Korean-inspired herbal hair oil crafted to boost hair growth, strengthen roots, and deliver a silky, radiant shine.</p>

<p>Infused with <strong>Korean Ginseng</strong> and a premium herbal oil complex, this lightweight yet deeply nourishing formula revitalizes the scalp, reduces hair breakage, and restores natural vitality to dull, weak hair. Inspired by time-honored Korean herbal traditions, <strong>Elixir Royale</strong> promotes stronger, smoother, and healthier-looking hair with every use.</p>

<h3>Key Benefits</h3>
<ul>
  <li>Boosts healthy hair growth</li>
  <li>Strengthens hair roots and reduces breakage</li>
  <li>Enhances silky smoothness and natural shine</li>
  <li>Nourishes scalp and improves hair texture</li>
</ul>

<h3>Powered by Premium Ingredients</h3>
<ul>
  <li>Sesamum Indicum (Sesame Oil) – Deep nourishment & strength</li>
  <li>Black Seed – Supports scalp health</li>
  <li>Black Soybean – Promotes stronger, thicker hair</li>
  <li>Mugwort – Soothes and revitalizes the scalp</li>
  <li>Sesame Oil – Adds shine and moisture</li>
  <li>Green Tea – Rich in antioxidants</li>
  <li>Rosemary – Stimulates scalp and hair follicles</li>
</ul>
<h3>Hansam Elixir Royale</h3><li>Where Korean herbal tradition meets modern hair care luxury</li>
`;

const DescShampoo = `
<h2>Hansam – Korean Herbal Tradition Shampoo</h2>
<p>Hair Loss • Thickening • Scalp Relief</p>
<p>Experience the power of ancient Korean herbal care with Hansam Korean Herbal Shampoo — a gentle, daily-use herbal formula designed to reduce hair fall, support thicker-looking hair, and soothe an irritated scalp.</p>
<p>This mild yet effective shampoo deeply cleanses excess sebum and product buildup without stripping natural moisture. Enriched with Korean Ginseng and a carefully selected Herbal Complex, it helps strengthen hair from the roots, improve scalp balance, and promote healthier, fuller-looking hair with continued use.</p>

<h3>Key Benefits</h3>
<ul>
  <li>Helps reduce hair loss and breakage</li>
  <li>Supports thicker, fuller-looking hair</li>
  <li>Gently cleanses excess oil and buildup</li>
  <li>Soothes dandruff and scalp irritation</li>
  <li>Strengthens scalp for daily balance</li>
</ul>

<h3>Enriched with Korean Herbal Complex</h3>
<ul>
  <li>Panax Ginseng Root Extract – Strengthens roots and supports hair growth</li>
  <li>Houttuynia Cordata Extract – Calms and purifies the scalp</li>
  <li>Artemisia (Mugwort) Extract – Soothes irritation and promotes scalp comfort</li>
  <li>Glycine Max (Black Soybean) Seed Extract – Nourishes and strengthens hair</li>
</ul>

<h3>Ingredients</h3>
<p>Water (Aqua), Cocamidopropyl Betaine, Panax Ginseng Root Extract, Houttuynia Cordata Extract, Artemisia Princeps Extract, Glycine Max Seed Extract, Sodium Chloride, Sodium Lauryl Methyl Isethionate, Citric Acid, Caprylyl Glycol, Herbal Fragrance, Sodium Benzoate, Potassium Sorbate</p>

<h3>How to Use</h3>
<ol>
  <li>Apply to wet hair</li>
  <li>Lather well and gently massage into scalp and hair</li>
  <li>Rinse thoroughly</li>
  <li>Use regularly for best results</li>
</ol>

<h3>Free From</h3>
<ul>
  <li>Silicones</li>
  <li>Sulfates</li>
  <li>Parabens</li>
  <li>Mineral Oil</li>
  <li>Synthetic Colorants</li>
</ul>
`;
const Desc3 = `
<h2>Hensam – Wellness Weight Loss</h2>
<p><strong>Premium Herbal Formula • Daily Wellness</strong></p>
<p>Support your metabolism naturally with <strong>Hensam Wellness Weight Loss</strong>, a carefully crafted herbal blend designed to promote healthy weight management and energy levels. Inspired by Korean herbal traditions, this formula balances appetite, energy, and digestion for daily wellness.</p>

<h3>Key Benefits</h3>
<ul>
<li>Supports healthy metabolism and energy levels</li>
<li>Aids digestion and nutrient absorption</li>
<li>Helps control appetite and cravings</li>
<li>Supports natural and balanced weight management</li>
</ul>

<h3>Key Herbal Actives</h3>
<ul>
<li>Korean Red Ginseng – Boosts metabolic activity and energy</li>
<li>Gymnea – Helps reduce sugar cravings and appetite</li>
<li>Garcinia – Supports fat metabolism and weight balance</li>
<li>Matcha – Rich in antioxidants, supports fat oxidation</li>
<li>Licorice Root – Supports digestion and gut comfort</li>
<li>12+ Premium Herbal Actives – For holistic metabolic support</li>
</ul>

<h3>How to Use</h3>
<ol>
<li>Take 1 teaspoon (approx. 3–5 g) with warm water</li>
<li>Consume 30–60 minutes before meals</li>
<li>Use twice daily for best results</li>
</ol>

<h3>Storage Instructions</h3>
<ul>
<li>Keep container tightly sealed</li>
<li>Store in a cool, dry place away from direct sunlight</li>
</ul>
`;

export const products = [
  {
    id: 1,
    title: "Main products",
    subTitle: "Weight Loss",
    subproducts: [
      {
        id: 1,
        title: "Hensam Wellness Shampoo",
        desc2: DescShampoo,
        price: 399,
        oldPrice: 499,
        reviews: 987,
        image: Hensam1,
        
      },
      {
        id: 2,
        title: "Weight management",
        desc: "Weight management with gentle metabolic support",
        price: 399,
        oldPrice: 499,
        reviews: 987,
        image: Hensam2,
      },
      {
        id: 3,
        title: "Men vitality support",
        desc: "Men vitality support for erectile function and stamina",
        price: 399,
        oldPrice: 499,
        reviews: 987,
        image: Hensam3,
      },
     
    ],
  },
  {
    id: 2,
    title: "Premium Herbal Weight Loss",
    subTitle: "Daily Wellness",
    subproducts: [
      {
        id: 1,
        title: "Premium Herbal Weight Loss",
        desc: "Supports immune function and overall health",
        price: 299,
        oldPrice: 399,
        reviews: 500,
        desc2:Desc3,
        image: Hensam2,
      },
      {
        id: 2,
        title: "Immunity Booster B",
        desc: "Boosts white blood cell activity",
        price: 349,
        oldPrice: 449,
        reviews: 400,
        image: Hensam1,
      },
      {
        id: 3,
        title: "Vitamin C Herbal Mix",
        desc: "Natural vitamin C for daily immune support",
        price: 379,
        oldPrice: 499,
        reviews: 720,
        image: Hensam1,
      },
      {
        id: 4,
        title: "Vitamin C Herbal Mix",
        desc: "Natural vitamin C for daily immune support",
        price: 379,
        oldPrice: 499,
        reviews: 720,
        image: Hensam1,
      },
      {
        id: 5,
        title: "Vitamin C Herbal Mix",
        desc: "Natural vitamin C for daily immune support",
        price: 379,
        oldPrice: 499,
        reviews: 720,
        image: Hensam1,
      },
      {
        id: 6,
        title: "Vitamin C Herbal Mix",
        desc: "Natural vitamin C for daily immune support",
        price: 379,
        oldPrice: 499,
        reviews: 720,
        image: Hensam1,
      },
      {
        id: 7,
        title: "Vitamin C Herbal Mix",
        desc: "Natural vitamin C for daily immune support",
        price: 379,
        oldPrice: 499,
        reviews: 720,
        image: Hensam1,
      },
    ],
  },
  {
    id: 3,
    title: "Energy Supplements",
    subTitle: "Daily Energy",
    subproducts: [
      {
        id: 1,
        title: "Hensam Wellness Hair Oil",
        price: 499,
        oldPrice: 699,
        reviews: 250,
        desc2: HairOil,
        image: Hensam3,
      },
      {
        id: 2,
        title: "Energy Supplement B",
        desc: "Enhances muscle power with herbal extracts",
        price: 549,
        oldPrice: 749,
        reviews: 300,
        image: Hensam1,
      },
      {
        id: 3,
        title: "Energy Supplement C",
        desc: "Natural energy source for the whole day",
        price: 599,
        oldPrice: 799,
        reviews: 100,
        image: Hensam1,
      },
      {
        id: 4,
        title: "Energy Supplement C",
        desc: "Natural energy source for the whole day",
        price: 599,
        oldPrice: 799,
        reviews: 100,
        image: Hensam1,
      },
    ],
  },
  {
    id: 4,
    title: "Vitamins & Nutrition",
    subTitle: "Daily Care",
    subproducts: [
      {
        id: 1,
        title: "Vitamin C Booster",
        desc: "Helps maintain strong immunity",
        price: 399,
        oldPrice: 599,
        reviews: 800,
        image: Hensam1,
      },
      {
        id: 2,
        title: "Vitamin D Strong",
        desc: "Supports bones and joints",
        price: 420,
        oldPrice: 650,
        reviews: 650,
        image: Hensam1,
      },
      {
        id: 3,
        title: "Multivitamin Mix",
        desc: "Complete vitamins for daily health",
        price: 450,
        oldPrice: 599,
        reviews: 700,
        image: Hensam1,
      },
      {
        id: 4,
        title: "Multivitamin Mix",
        desc: "Complete vitamins for daily health",
        price: 450,
        oldPrice: 599,
        reviews: 700,
        image: Hensam1,
      },
    ],
  },
  {
    id: 5,
    title: "Hair Care",
    subTitle: "Healthy Hair",
    subproducts: [
      {
        id: 1,
        title: "Hair Growth Oil",
        desc: "Stimulates follicle growth naturally",
        price: 550,
        oldPrice: 750,
        reviews: 900,
        image: Hensam1,
      },
      {
        id: 2,
        title: "Anti Hairfall Serum",
        desc: "Reduces hair fall with herbal blend",
        price: 650,
        oldPrice: 850,
        reviews: 850,
        image: Hensam1,
      },
      {
        id: 3,
        title: "Anti Hairfall Serum",
        desc: "Reduces hair fall with herbal blend",
        price: 650,
        oldPrice: 850,
        reviews: 850,
        image: Hensam1,
      },
    ],
  },
  {
    id: 6,
    title: "Skin Care",
    subTitle: "Glowing Skin",
    subproducts: [
      {
        id: 1,
        title: "Skin Glow Serum",
        desc: "Makes skin bright and glowing naturally",
        price: 699,
        oldPrice: 899,
        reviews: 1000,
        image: Hensam1,
      },
      {
        id: 2,
        title: "Anti Acne Pack",
        desc: "Reduces acne and removes dark spots",
        price: 499,
        oldPrice: 699,
        reviews: 750,
        image: Hensam1,
      },
      {
        id: 3,
        title: "Whitening Cream",
        desc: "Brightens complexion with herbal extracts",
        price: 850,
        oldPrice: 999,
        reviews: 600,
        image: Hensam1,
      },
      {
        id: 4,
        title: "Whitening Cream",
        desc: "Brightens complexion with herbal extracts",
        price: 850,
        oldPrice: 999,
        reviews: 600,
        image: Hensam1,
      },
      {
        id: 5,
        title: "Whitening Cream",
        desc: "Brightens complexion with herbal extracts",
        price: 850,
        oldPrice: 999,
        reviews: 600,
        image: Hensam1,
      },
      {
        id: 6,
        title: "Whitening Cream",
        desc: "Brightens complexion with herbal extracts",
        price: 850,
        oldPrice: 999,
        reviews: 600,
        image: Hensam1,
      },
      {
        id: 7,
        title: "Whitening Cream",
        desc: "Brightens complexion with herbal extracts",
        price: 850,
        oldPrice: 999,
        reviews: 600,
        image: Hensam1,
      },
      {
        id: 8,
        title: "Whitening Cream",
        desc: "Brightens complexion with herbal extracts",
        price: 850,
        oldPrice: 999,
        reviews: 600,
        image: Hensam1,
      },
    ],
  },
  {
    id: 7,
    title: "Bone & Joint",
    subTitle: "Joint Support",
    subproducts: [
      {
        id: 1,
        title: "Joint Pain Relief",
        desc: "Quick relief from joint pain",
        price: 450,
        oldPrice: 650,
        reviews: 400,
        image: Hensam1,
      },
      {
        id: 2,
        title: "Bone Strength Tablets",
        desc: "Strengthens bones naturally",
        price: 520,
        oldPrice: 699,
        reviews: 380,
        image: Hensam1,
      },
      {
        id: 3,
        title: "Bone Strength Tablets",
        desc: "Strengthens bones naturally",
        price: 520,
        oldPrice: 699,
        reviews: 380,
        image: Hensam1,
      },
      {
        id: 4,
        title: "Bone Strength Tablets",
        desc: "Strengthens bones naturally",
        price: 520,
        oldPrice: 699,
        reviews: 380,
        image: Hensam1,
      },
    ],
  },
  {
    id: 8,
    title: "Heart Health",
    subTitle: "Cardio Support",
    subproducts: [
      {
        id: 1,
        title: "Heart Care Supplement",
        desc: "Supports heart and blood circulation",
        price: 799,
        oldPrice: 999,
        reviews: 900,
        image: Hensam1,
      },
      {
        id: 2,
        title: "Cholesterol Control",
        desc: "Reduces cholesterol naturally",
        price: 650,
        oldPrice: 850,
        reviews: 800,
        image: Hensam1,
      },
      {
        id: 3,
        title: "Blood Pressure Support",
        desc: "Balances blood pressure effectively",
        price: 550,
        oldPrice: 750,
        reviews: 700,
        image: Hensam1,
      },
      {
        id: 3,
        title: "Blood Pressure Support",
        desc: "Balances blood pressure effectively",
        price: 550,
        oldPrice: 750,
        reviews: 700,
        image: Hensam1,
      },
      {
        id: 4,
        title: "Blood Pressure Support",
        desc: "Balances blood pressure effectively",
        price: 550,
        oldPrice: 750,
        reviews: 700,
        image: Hensam1,
      },
    ],
  },
];
