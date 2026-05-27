import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sun, Moon, Sparkles, Clock, X, Check } from 'lucide-react';

/* ════════════════════════════════════════
   NATURAL DATABASE
════════════════════════════════════════ */
const NAT = {
  Oily: {
    am: [
      { step: 'Cleanse', name: 'Neem & Besan Wash', emoji: '🌿', ingredients: 'Besan, neem powder, rose water, lemon drops', prep: 'Mix 2 tbsp besan + 1 tsp neem powder + rose water into a paste. Apply and rinse gently.', freq: 'Daily', purpose: 'Controls oil, kills acne bacteria, unclogs pores' },
      { step: 'Tone', name: 'Green Tea & ACV Toner', emoji: '🍵', ingredients: 'Brewed green tea, 1 part ACV, 4 parts water', prep: 'Mix cooled green tea with diluted ACV. Apply with cotton pad.', freq: 'Daily', purpose: 'Tightens pores, balances pH, controls sebum' },
      { step: 'Moisturize', name: 'Aloe Vera Gel', emoji: '🌵', ingredients: 'Fresh aloe vera gel, 1 drop lavender essential oil', prep: 'Scoop fresh gel from leaf. Apply thin layer on damp skin.', freq: 'Daily', purpose: 'Lightweight hydration without shine' },
    ],
    pm: [
      { step: 'Cleanse', name: 'Neem & Honey Cleanser', emoji: '🍯', ingredients: 'Raw honey, neem powder, warm water', prep: 'Mix 1 tbsp honey + ½ tsp neem. Massage gently, rinse with lukewarm water.', freq: 'Daily', purpose: 'Deep cleanse pores, removes pollution and sebum buildup' },
      { step: 'Treat', name: 'Tea Tree Spot Serum', emoji: '🫧', ingredients: 'Tea tree oil (2 drops), aloe vera gel base (1 tbsp)', prep: 'Mix and apply on active breakouts only with fingertip.', freq: 'Daily – spots only', purpose: 'Reduces active acne overnight' },
      { step: 'Moisturize', name: 'Aloe & Cucumber Cream', emoji: '🥒', ingredients: 'Aloe vera gel, cucumber juice, few drops of glycerin', prep: 'Blend and apply liberally. Refrigerate extra for freshness.', freq: 'Daily', purpose: 'Soothing night hydration without clogging pores' },
    ],
  },
  Dry: {
    am: [
      { step: 'Cleanse', name: 'Honey & Milk Wash', emoji: '🍯', ingredients: 'Raw honey, cold milk, oat flour', prep: 'Mix 1 tbsp honey + 2 tbsp milk + 1 tsp oat flour. Gently massage and rinse.', freq: 'Daily', purpose: 'Cleanses without stripping natural moisture' },
      { step: 'Tone', name: 'Rose Water Mist', emoji: '🌹', ingredients: 'Pure steam-distilled rose water', prep: 'Spray 2–3 times on damp face. Pat gently, do not rub.', freq: 'Daily', purpose: 'Restores pH, adds a hydrating dewiness' },
      { step: 'Moisturize', name: 'Shea & Rosehip Oil', emoji: '🧈', ingredients: 'Shea butter, rosehip seed oil, vitamin E oil', prep: 'Warm between palms, press into skin lightly while still damp.', freq: 'Daily', purpose: 'Seals in moisture and restores lipid barrier' },
    ],
    pm: [
      { step: 'Cleanse', name: 'Almond Oil Cleanse', emoji: '🤍', ingredients: 'Sweet almond oil, warm damp cloth', prep: 'Massage 4–5 drops into face for 60 secs. Wipe off with warm cloth.', freq: 'Daily', purpose: 'Oil cleansing removes impurities without dryness' },
      { step: 'Treat', name: 'Kumkumadi Tailam', emoji: '✨', ingredients: 'Saffron, red sandalwood, sesame oil (or ready-made Kumkumadi oil)', prep: '3–4 drops. Press into skin from center outward. Leave overnight.', freq: 'Nightly', purpose: 'Ancient Ayurvedic luminosity oil; reduces dryness and dullness' },
      { step: 'Moisturize', name: 'Avocado & Honey Mask-Cream', emoji: '🥑', ingredients: 'Half ripe avocado, honey, almond oil', prep: 'Mash and apply as thick layer. Leave 20 mins or overnight.', freq: 'Nightly', purpose: 'Intense overnight barrier repair for parched skin' },
    ],
  },
  Combination: {
    am: [
      { step: 'Cleanse', name: 'Rose Water & Aloe Cleanser', emoji: '🌹', ingredients: 'Aloe vera gel, rose water, glycerin (optional)', prep: 'Mix equal parts aloe gel and rose water. Apply and rinse gently.', freq: 'Daily', purpose: 'Balances T-zone without drying cheeks' },
      { step: 'Tone', name: 'Diluted ACV Toner', emoji: '🍎', ingredients: '1 tsp apple cider vinegar + 4 tsp filtered water', prep: 'Mix and apply with cotton ball. Skip oily areas if sensitive.', freq: 'Every other day', purpose: 'Balances pH across both dry and oily zones' },
      { step: 'Moisturize', name: 'Jojoba & Aloe Blend', emoji: '🌺', ingredients: 'Jojoba oil, aloe vera gel', prep: 'Mix 3 drops jojoba with 1 tsp aloe. Apply thin layer focusing on cheeks.', freq: 'Daily', purpose: 'Mimics skin sebum; perfectly balanced for combination skin' },
    ],
    pm: [
      { step: 'Cleanse', name: 'Neem & Tulsi Face Rinse', emoji: '🌿', ingredients: 'Neem leaves, tulsi leaves, boiled water (cooled)', prep: 'Boil leaves, cool to room temp. Use as a final rinse after regular cleanse.', freq: 'Daily', purpose: 'Antibacterial rinse that targets oily zone bacteria' },
      { step: 'Treat', name: 'Neem & Licorice Night Oil', emoji: '🌙', ingredients: 'Neem extract, licorice root powder, coconut oil base', prep: 'Mix ½ tsp each in 2 tbsp coconut oil. Apply to affected zones.', freq: 'Nightly', purpose: 'Spot-targets oily areas, brightens dry zones simultaneously' },
      { step: 'Moisturize', name: 'Aloe & Rosehip Gel', emoji: '🌸', ingredients: 'Aloe vera gel, 2 drops rosehip oil', prep: 'Mix and apply light layer over entire face.', freq: 'Daily', purpose: 'Balances moisture without heaviness overnight' },
    ],
  },
  Sensitive: {
    am: [
      { step: 'Cleanse', name: 'Oat & Chamomile Wash', emoji: '🌸', ingredients: 'Colloidal oat powder, cooled chamomile tea', prep: 'Mix 1 tbsp oat powder with chamomile tea to a paste. Gentle circular massage, cool water rinse.', freq: 'Daily', purpose: 'Ultra-soothing for easily irritated or reactive skin' },
      { step: 'Tone', name: 'Cucumber & Aloe Mist', emoji: '🥒', ingredients: 'Cucumber juice, aloe vera gel, rose water', prep: 'Blend and strain. Spray or dab onto face with clean hands.', freq: 'Daily', purpose: 'Instantly calms redness and soothes inflammation' },
      { step: 'Moisturize', name: 'Calendula & Kokum Balm', emoji: '🌻', ingredients: 'Calendula infused oil, kokum butter, oat extract', prep: 'Warm between fingers. Press gently into skin — do not rub.', freq: 'Twice daily', purpose: 'Heals, protects and soothes reactive skin' },
    ],
    pm: [
      { step: 'Cleanse', name: 'Cold Milk Cleanse', emoji: '🥛', ingredients: 'Raw cold milk, cotton pads', prep: 'Dip cotton in cold milk. Gently wipe face in upward strokes.', freq: 'Daily', purpose: 'Lactic acid gently cleanses without triggering sensitivity' },
      { step: 'Treat', name: 'Centella & Turmeric Serum', emoji: '🌱', ingredients: 'Centella asiatica extract, micro-turmeric, aloe vera gel', prep: 'Mix pinch of turmeric in 1 tbsp aloe. Add a drop of centella extract (or use cica cream as base).', freq: 'Nightly', purpose: 'Anti-inflammatory, heals sensitized skin overnight' },
      { step: 'Moisturize', name: 'Aloe & Shea Night Balm', emoji: '🫧', ingredients: 'Shea butter, aloe vera gel, lavender EO (1 drop optional)', prep: 'Warm shea in palms, mix with aloe gel. Apply gently.', freq: 'Nightly', purpose: 'Deeply nourishing barrier restore for sensitive skin' },
    ],
  },
  Normal: {
    am: [
      { step: 'Cleanse', name: 'Sandalwood & Rose Wash', emoji: '🌼', ingredients: 'Sandalwood powder, rose water, raw milk', prep: 'Mix 1 tsp sandalwood + 2 tbsp rose water + 1 tsp milk into paste. Rinse gently.', freq: 'Daily', purpose: 'Maintains healthy glow and skin balance' },
      { step: 'Tone', name: 'Rose Water', emoji: '🌹', ingredients: 'Pure rose water', prep: 'Spray or apply with hands after cleansing.', freq: 'Daily', purpose: 'Refreshes and maintains natural pH balance' },
      { step: 'Moisturize', name: 'Rosehip & Aloe', emoji: '🌸', ingredients: 'Rosehip oil, aloe vera gel, vitamin E', prep: 'Mix 3 drops rosehip in 1 tsp aloe. Press into skin.', freq: 'Daily', purpose: 'Prevents early aging, maintains glow' },
    ],
    pm: [
      { step: 'Cleanse', name: 'Rice Water Cleanser', emoji: '🌾', ingredients: 'Fermented rice water, cotton pad', prep: 'Use day-old rice water. Apply with cotton, rinse with cool water.', freq: 'Daily', purpose: 'Brightens and gently cleanses normal to glowing skin' },
      { step: 'Treat', name: 'Amla Vitamin C Serum', emoji: '✨', ingredients: 'Fresh amla juice or amla powder, glycerin, aloe vera', prep: 'Mix 1 tsp amla juice + 1 tsp aloe + ½ tsp glycerin. Apply evenly.', freq: 'Nightly', purpose: 'Natural Vitamin C for brightening and collagen boost' },
      { step: 'Moisturize', name: 'Kumkumadi + Aloe', emoji: '🌟', ingredients: 'Kumkumadi oil (3 drops), aloe vera gel', prep: 'Mix and apply as night moisturizer.', freq: 'Nightly', purpose: 'Luminosity and anti-aging maintenance' },
    ],
  },
};

const WEEKEND_MASKS = {
  Oily:        { sat: { name: 'Multani Mitti & Neem Mask', emoji: '🪨', ingredients: 'Multani mitti, neem powder, rose water', prep: 'Mix to thick paste. Apply 15 mins, rinse with cool water.', purpose: 'Deep cleanse, oil absorption, acne control' }, sun: { name: 'Turmeric & Honey Glow Mask', emoji: '🍯', ingredients: 'Raw honey, turmeric, lemon drops', prep: 'Mix and apply 15 mins. Rinse with milk then water.', purpose: 'Brightening, antibacterial, post-acne marks' } },
  Dry:         { sat: { name: 'Banana & Honey Hydration Mask', emoji: '🍌', ingredients: 'Ripe banana, raw honey, almond oil drops', prep: 'Mash together, apply 20 mins, rinse gently.', purpose: 'Intense moisture surge for parched skin' }, sun: { name: 'Avocado & Yogurt Mask', emoji: '🥑', ingredients: 'Half avocado, full-fat yogurt, honey', prep: 'Blend, apply 20 mins, rinse with lukewarm water.', purpose: 'Lipid replenishment and deep nourishment' } },
  Combination: { sat: { name: 'Besan & Curd Ubtan', emoji: '✨', ingredients: 'Besan, curd, turmeric, rose water', prep: 'Mix to paste, apply 15 mins, scrub gently while rinsing.', purpose: 'Traditional radiance mask for combined skin zones' }, sun: { name: 'Papaya & Oat Exfoliant', emoji: '🍈', ingredients: 'Raw papaya pulp, fine oat powder, honey', prep: 'Mix and apply with gentle circular motion. Leave 10 mins, rinse.', purpose: 'Natural AHA exfoliation and brightening' } },
  Sensitive:   { sat: { name: 'Oat & Honey Soothe Mask', emoji: '🌸', ingredients: 'Colloidal oats, raw honey, chamomile tea', prep: 'Mix to gentle paste, apply 20 mins, rinse with cool water.', purpose: 'Calming, anti-inflammatory, redness reduction' }, sun: { name: 'Aloe & Cucumber Jelly Mask', emoji: '🥒', ingredients: 'Fresh aloe vera gel, cucumber pulp', prep: 'Blend and refrigerate. Apply cold for 20 mins.', purpose: 'Cooling, soothing, hydrating reset' } },
  Normal:      { sat: { name: 'Tomato & Sandalwood Mask', emoji: '🍅', ingredients: 'Fresh tomato pulp, sandalwood powder', prep: 'Mix, apply 15 mins, rinse. Apply only in evening.', purpose: 'Brightening, pore tightening, glow maintenance' }, sun: { name: 'Aloe & Turmeric Glow', emoji: '🌟', ingredients: 'Aloe vera, turmeric, rose water', prep: 'Mix thin paste, apply 15 mins, rinse with milk then water.', purpose: 'Weekly glow reset and antioxidant boost' } },
};

const MONTHLY_WEEKS = [
  { week: 'Week 1', theme: 'Neem & Tulsi', emoji: '🌿', desc: 'Antibacterial & purifying week. Focus on deep cleansing and acne control.' },
  { week: 'Week 2', theme: 'Turmeric & Honey', emoji: '💛', desc: 'Brightening & healing week. Fade marks, boost radiance and fight bacteria.' },
  { week: 'Week 3', theme: 'Aloe Vera & Rose Water', emoji: '🌹', desc: 'Hydration & calming week. Soothe, restore and deeply hydrate skin.' },
  { week: 'Week 4', theme: 'Sandalwood & Saffron', emoji: '✨', desc: 'Glow & repair week. Traditional Ayurvedic luminosity and skin repair.' },
];

/* ════════════════════════════════════════
   PRODUCTS DATABASE
════════════════════════════════════════ */
const PRODUCTS = {
  cleanser: [
    { name: 'Salicylic Acid Cleanser', brand: 'Minimalist', active: '2% Salicylic Acid', price: 299, types: ['Oily', 'Combination'], concerns: ['Acne', 'Pores'], why: 'Unclogs pores and controls acne breakouts effectively.' },
    { name: 'Gentle Skin Cleanser', brand: 'Cetaphil', active: 'Glycerin', price: 333, types: ['Sensitive', 'Dry'], concerns: ['Sensitivity', 'Dryness'], why: 'Non-irritating formula for sensitive and dry skin.' },
    { name: 'Hyaluronic Acid Face Wash', brand: 'Plum', active: 'Hyaluronic Acid', price: 550, types: ['Dry', 'Normal'], concerns: ['Dryness'], why: 'Cleanses while delivering hydration to dry skin.' },
    { name: 'Effaclar Foaming Gel', brand: 'La Roche-Posay', active: 'Zinc PCA', price: 950, types: ['Oily'], concerns: ['Acne', 'Pores'], why: 'Clinical-grade cleanser for oily/acne-prone skin.' },
  ],
  toner: [
    { name: 'Green Tea Toner', brand: 'Plum', active: 'Green Tea Extract', price: 390, types: ['Oily', 'Combination'], concerns: ['Pores', 'Acne'], why: 'Tightens pores and reduces excess sebum.', optional: true },
    { name: 'Centella Toner', brand: 'Purito', active: 'Centella Asiatica', price: 950, types: ['Sensitive', 'Dry'], concerns: ['Sensitivity', 'Dryness'], why: 'Calming toner for inflamed or reactive skin.', optional: true },
    { name: 'Rose Water Mist', brand: 'Forest Essentials', active: 'Rose Water', price: 450, types: ['Normal', 'Combination'], concerns: ['Dullness'], why: 'Balances pH and adds a dewy glow.', optional: true },
  ],
  serum: [
    { name: 'Niacinamide 10% Serum', brand: 'Minimalist', active: 'Niacinamide', price: 599, types: ['Oily', 'Combination', 'Normal'], concerns: ['Acne', 'Pores', 'Dullness'], why: 'Reduces blemishes, minimizes pores, evens skin tone.', optional: true },
    { name: '10% Vitamin C Serum', brand: 'Plum', active: 'Ethyl Ascorbic Acid', price: 790, types: ['All'], concerns: ['Dullness', 'Tanning', 'Pigmentation'], why: 'Brightens tone and fades hyperpigmentation.', optional: true },
    { name: 'HA 2%+B5 Serum', brand: 'The Ordinary', active: 'Hyaluronic Acid', price: 590, types: ['Dry', 'Sensitive'], concerns: ['Dryness'], why: 'Multi-weight HA for deep surface hydration.', optional: true },
  ],
  moisturizer: [
    { name: 'Oil-Free Moisturizer', brand: 'Plum', active: 'Squalane', price: 350, types: ['Oily', 'Combination'], concerns: ['Acne'], why: 'Lightweight, non-comedogenic for oily skin.' },
    { name: 'Ceramide Moisturising Cream', brand: 'CeraVe', active: 'Ceramides', price: 499, types: ['Dry', 'Sensitive', 'Normal'], concerns: ['Dryness', 'Sensitivity'], why: 'Restores skin barrier with essential ceramides.' },
  ],
  sunscreen: [
    { name: 'SPF 50 PA++++ Sunscreen', brand: 'Minimalist', active: 'Tinosorb M', price: 399, types: ['All'], concerns: ['Tanning', 'Pigmentation'], why: 'No white cast, protects from UV-A, UV-B and visible light.' },
    { name: 'UV Doux SPF 50', brand: 'Brinton', active: 'Zinc Oxide & TiO2', price: 699, types: ['Sensitive', 'Dry'], concerns: ['Sensitivity'], why: 'Mineral filters ideal for sensitive, post-treatment skin.' },
  ],
  treatment: [
    { name: 'BHA Liquid Exfoliant', brand: 'COSRX', active: 'Betaine Salicylate', price: 1590, types: ['Oily', 'Combination'], concerns: ['Acne', 'Pores'], why: 'Dissolves blackheads and whiteheads overnight.', optional: true },
    { name: 'Retinol 0.2% Serum', brand: 'Minimalist', active: 'Retinol', price: 689, types: ['Normal', 'Combination'], concerns: ['Aging', 'Dullness'], why: 'Stimulates collagen and cell turnover overnight.', optional: true },
  ],
};

const BUDGET_MAX = { '₹200–₹500': 500, '₹500–₹1000': 1000, '₹1000–₹2000': 2000, 'No budget limit': 99999 };

function pickProduct(pool, skinType, concerns, budgetMax) {
  let candidates = pool.filter(p => p.price <= budgetMax);
  if (!candidates.length) candidates = pool;
  const typeMatch = candidates.filter(p => p.types.includes(skinType) || p.types.includes('All'));
  if (typeMatch.length) candidates = typeMatch;
  const concernMatch = candidates.filter(p => concerns.some(c => p.concerns?.includes(c)));
  return (concernMatch.length ? concernMatch : candidates)[0];
}

function buildProductRoutine(skinType, concerns, budget, skippedSteps) {
  const max = BUDGET_MAX[budget] || 1000;
  const isSkipped = s => skippedSteps.includes(s);
  const pick = cat => pickProduct(PRODUCTS[cat], skinType, concerns, max);

  const am = [
    { cat: 'cleanser', ...pick('cleanser') },
    !isSkipped('toner') && pick('toner') && { cat: 'toner', ...pick('toner') },
    !isSkipped('serum') && pick('serum') && { cat: 'serum', ...pick('serum') },
    { cat: 'sunscreen', ...pick('sunscreen') },
  ].filter(Boolean).map((p, i) => ({ ...p, id: `am-${i}` }));

  const pm = [
    { cat: 'cleanser', ...pick('cleanser') },
    !isSkipped('toner') && pick('toner') && { cat: 'toner', ...pick('toner') },
    !isSkipped('serum') && pick('serum') && { cat: 'serum', ...pick('serum') },
    { cat: 'moisturizer', ...pick('moisturizer') },
    !isSkipped('treatment') && pick('treatment') && { cat: 'treatment', ...pick('treatment') },
  ].filter(Boolean).map((p, i) => ({ ...p, id: `pm-${i}` }));

  const totalCost = [...new Set([...am, ...pm].map(p => p.name))]
    .map(n => [...am, ...pm].find(p => p.name === n)?.price || 0)
    .reduce((a, b) => a + b, 0);

  return { am, pm, totalCost };
}

/* ════════════════════════════════════════
   SKIP POPUP
════════════════════════════════════════ */
const SkipPopup = ({ step, onConfirm, onCancel }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
    <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
      style={{ background: 'white', borderRadius: '22px', padding: '36px', maxWidth: '400px', width: '100%', boxShadow: '0 20px 60px rgba(0,0,0,0.18)', textAlign: 'center' }}>
      <div style={{ fontSize: '2.5rem', marginBottom: '14px' }}>🤔</div>
      <h3 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, fontSize: '1.25rem', color: '#1A1C1E', marginBottom: '10px' }}>Skip {step}?</h3>
      <p style={{ color: '#5C635B', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '22px' }}>
        Skipping this step will <strong>reduce your routine cost</strong> and simplify your daily plan. You can restore it anytime.
      </p>
      <div style={{ display: 'flex', gap: '12px' }}>
        <button onClick={onCancel} style={{ flex: 1, padding: '12px', borderRadius: '12px', border: '1.5px solid #E0DDD6', background: 'white', fontWeight: 600, color: '#5C635B', cursor: 'pointer' }}>Keep It</button>
        <button onClick={onConfirm} style={{ flex: 1, padding: '12px', borderRadius: '12px', background: '#7C4DFF', color: 'white', fontWeight: 700, cursor: 'pointer' }}>Yes, Skip</button>
      </div>
    </motion.div>
  </motion.div>
);

/* ════════════════════════════════════════
   NATURAL STEP CARD
════════════════════════════════════════ */
const NatCard = ({ item, i, isAI }) => (
  <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
    style={{ background: 'white', borderRadius: '18px', padding: '20px 22px', border: isAI ? '1.5px solid #C4B5FD' : '1.5px solid #C8DFC0', marginBottom: '12px' }}>
    <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
      <div style={{ width: '48px', height: '48px', borderRadius: '13px', background: isAI ? '#EDE9FE' : '#EAF2E3', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', flexShrink: 0, border: `1px solid ${isAI ? '#C4B5FD' : '#C8DFC0'}` }}>{item.emoji || '🌿'}</div>
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '6px', marginBottom: '4px' }}>
          <div>
            <p style={{ fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1.5px', color: isAI ? '#7C3AED' : '#2A4D37', marginBottom: '2px' }}>{item.step}</p>
            <h4 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, fontSize: '0.98rem', color: '#1A1C1E' }}>{item.name}</h4>
          </div>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {isAI
              ? <span style={{ padding: '3px 10px', background: '#EDE9FE', color: '#7C3AED', fontSize: '0.7rem', fontWeight: 700, borderRadius: '99px', border: '1px solid #C4B5FD' }}>🤖 AI Suggested</span>
              : <span style={{ padding: '3px 10px', background: '#EAF2E3', color: '#2A4D37', fontSize: '0.7rem', fontWeight: 700, borderRadius: '99px', border: '1px solid #C8DFC0' }}>📋 From Catalog</span>
            }
            <span style={{ padding: '3px 10px', background: '#F4F2ED', color: '#5C635B', fontSize: '0.7rem', fontWeight: 600, borderRadius: '99px' }}>{item.freq}</span>
          </div>
        </div>
        <p style={{ fontSize: '0.78rem', color: isAI ? '#7C3AED' : '#2A4D37', fontWeight: 600, marginBottom: '4px' }}>🌿 <strong>Ingredients:</strong> {item.ingredients}</p>
        <p style={{ fontSize: '0.78rem', color: '#5C635B', marginBottom: '6px' }}>📋 <strong>Preparation:</strong> {item.prep}</p>
        <div style={{ padding: '6px 10px', background: isAI ? '#EDE9FE30' : '#EAF2E330', borderRadius: '8px', borderLeft: `3px solid ${isAI ? '#7C3AED' : '#2A4D37'}` }}>
          <p style={{ fontSize: '0.78rem', color: isAI ? '#6D28D9' : '#3D6B4F', lineHeight: 1.5 }}>💡 <strong>Why this works:</strong> {item.purpose}</p>
        </div>
      </div>
    </div>
  </motion.div>
);

/* ════════════════════════════════════════
   PRODUCT STEP CARD
════════════════════════════════════════ */
const ProdCard = ({ item, i, mode, onSkip, skipped }) => {
  const accent = mode === 'am' ? '#7C4DFF' : '#5B21B6';
  const lightBg = '#F3EFFF';
  const canSkip = item.optional;
  return (
    <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: skipped ? 0.45 : 1, x: 0 }} transition={{ delay: i * 0.08 }}
      style={{ background: 'white', borderRadius: '18px', padding: '20px 22px', border: skipped ? '1.5px dashed #D4C8FF' : '1.5px solid #D4C8FF', marginBottom: '12px', transition: 'all 0.2s' }}>
      <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
        <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: lightBg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '1rem', color: accent, flexShrink: 0, border: `1px solid #D4C8FF` }}>{i + 1}</div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '6px', marginBottom: '4px' }}>
            <div>
              <p style={{ fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1.5px', color: accent, marginBottom: '2px' }}>{item.cat}</p>
              <h4 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, fontSize: '0.98rem', color: skipped ? '#aaa' : '#1A1C1E', textDecoration: skipped ? 'line-through' : 'none' }}>{item.name}</h4>
              <p style={{ fontSize: '0.78rem', color: '#5C635B', marginTop: '2px' }}>{item.brand} · <span style={{ color: accent, fontWeight: 600 }}>{item.active}</span></p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
              <p style={{ fontWeight: 800, fontSize: '1rem', color: '#1A1C1E' }}>₹{item.price}</p>
              {canSkip && !skipped && (
                <button onClick={() => onSkip(item.cat)}
                  style={{ padding: '4px 12px', borderRadius: '8px', border: '1.5px solid #E0DDD6', background: 'white', color: '#5C635B', fontSize: '0.72rem', fontWeight: 600, cursor: 'pointer' }}>
                  Skip
                </button>
              )}
              {skipped && <span style={{ fontSize: '0.72rem', color: '#aaa', fontWeight: 600 }}>Skipped</span>}
            </div>
          </div>
          {!skipped && item.why && (
            <div style={{ padding: '6px 10px', background: '#F3EFFF50', borderRadius: '8px', borderLeft: `3px solid ${accent}` }}>
              <p style={{ fontSize: '0.78rem', color: accent, lineHeight: 1.5 }}>💡 {item.why}</p>
            </div>
          )}
          {canSkip && !skipped && (
            <p style={{ fontSize: '0.72rem', color: '#8E9B8E', marginTop: '5px' }}>⚡ Optional — skip to reduce cost</p>
          )}
        </div>
      </div>
    </motion.div>
  );
};

/* ════════════════════════════════════════
   MAIN COMPONENT
════════════════════════════════════════ */
const RoutineBuilder = ({ userData, setUserData }) => {
  const navigate = useNavigate();
  const [tab, setTab] = useState('am');
  const [skipPopup, setSkipPopup] = useState(null);
  const [localSkipped, setLocalSkipped] = useState(userData?.skippedSteps || []);

  const mode = userData?.routinePreference || userData?.routine?.mode || userData?.mode || 'product';
  const budget = userData?.budget || '₹500–₹1000';
  const planType = userData?.planType || 'weekly';
  const skinType = userData?.profile?.type || 'Combination';
  const concerns = userData?.profile?.concerns || ['Acne'];

  const isNatural = mode === 'natural' || mode === 'ayurvedic';
  const accentColor = isNatural ? '#2A4D37' : '#7C4DFF';
  const modeLabel = isNatural ? '🌿 Ayurvedic Mode' : '🧴 Product-Based Mode';

  // Extract from AI Recommendations based on selected mode
  const rawRecommendations = userData?.profile?.backendRecommendations || userData?.recommendations || {};
  let recsSource = isNatural 
    ? (rawRecommendations.natural || []) 
    : (mode === 'clinical' ? (rawRecommendations.dermatologist || []) : (rawRecommendations.product || []));
  
  // Create a copy so we don't mutate the raw array directly
  let recs = [...recsSource];

  // Natural data mapping
  let natData = null;
  let weekendMasks = null;
  const natTabs = ['am', 'pm']; // Only keeping AM/PM for simplicity with dynamic data
  
  if (isNatural) {
    if (recs.length === 0) {
      recs = [
        { remedy_name: 'Aloe Vera Gel', ingredients: 'Fresh aloe gel', steps: 'Apply for 15 min', frequency: 'daily', usage: 'day', reason: 'Soothes and heals skin' },
        { remedy_name: 'Rose Water Mist', ingredients: 'Pure rose water', steps: 'Spray generously', frequency: 'daily', usage: 'both', reason: 'Balances pH' },
        { remedy_name: 'Neem Paste', ingredients: 'Neem powder, water', steps: 'Apply on spots', frequency: 'weekly', usage: 'night', reason: 'Antibacterial spot treatment' },
        { remedy_name: 'Turmeric & Honey', ingredients: 'Turmeric, honey', steps: 'Apply thin layer', frequency: 'weekly', usage: 'night', reason: 'Brightens skin' }
      ];
    }

    const amRecs = recs.filter((r) => r.usage?.toLowerCase().includes('day') || r.usage?.toLowerCase().includes('both') || r.frequency?.toLowerCase().includes('daily') || !r.usage);
    const pmRecs = recs.filter((r) => r.usage?.toLowerCase().includes('night') || r.usage?.toLowerCase().includes('both') || r.frequency?.toLowerCase().includes('weekly') || r.frequency?.toLowerCase().includes('2x') || !r.usage);
    
    // Map remedy data to NatCard expected format
    const formatRemedy = (r, idx, prefix) => ({
      id: r.id || `${prefix}-${idx}`,
      step: 'Remedy',
      name: r.remedy_name || r.name,
      emoji: r.source === 'ai' ? '🤖' : '🌿',
      ingredients: r.ingredients || 'Natural ingredients',
      prep: r.steps || r.prep || 'Follow instructions',
      freq: r.frequency || 'Daily',
      purpose: r.reason || (r.precautions ? `Precaution: ${r.precautions}` : 'Soothes and heals skin'),
      source: r.source || 'catalog'
    });

    natData = {
      am: amRecs.map((r, i) => formatRemedy(r, i, 'am')).slice(0, 3), 
      pm: pmRecs.map((r, i) => formatRemedy(r, i, 'pm')).slice(0, 3) 
    };
  }

  // Product data mapping
  let prodData = null;
  let budgetMax = 1000;
  let isOverBudget = false;

  if (!isNatural) {
    if (budget.toString().includes("200")) budgetMax = 500;
    if (budget.toString().includes("500")) budgetMax = 1000;
    if (budget.toString().includes("1000")) budgetMax = 2000;
    if (budget.toString().includes("No limit")) budgetMax = 99999;
    
    if (recs.length === 0) {
      const generatedProd = buildProductRoutine(skinType, concerns, budget, localSkipped);
      isOverBudget = generatedProd.totalCost > budgetMax;
      prodData = { 
        am: generatedProd.am, 
        pm: generatedProd.pm, 
        totalCost: generatedProd.totalCost 
      };
    } else {
      const amRecs = recs.filter(r => r.usage?.toLowerCase().includes('day') || r.usage?.toLowerCase().includes('both') || !r.usage);
      const pmRecs = recs.filter(r => r.usage?.toLowerCase().includes('night') || r.usage?.toLowerCase().includes('both') || r.usage?.toLowerCase().includes('weekly') || !r.usage);
      
      // Map product data to ProdCard format
      const formatProduct = (p, idx, prefix) => ({
        id: p.id || p.product_name || p.name || `${prefix}-${idx}`,
        cat: p.product_type || 'Skincare',
        name: p.product_name || p.name,
        brand: p.brand || 'Dermatologist Recommended',
        active: p.ingredients || 'Active ingredients',
        price: p.price || 500,
        why: p.recommended_for || 'Great for your skin concerns',
        optional: p.price > 800
      });

      const am = amRecs.map((p, i) => formatProduct(p, i, 'am')).filter(p => !localSkipped.includes(p.cat)).slice(0, 4);
      const pm = pmRecs.map((p, i) => formatProduct(p, i, 'pm')).filter(p => !localSkipped.includes(p.cat)).slice(0, 4);
      
      const totalCost = [...am, ...pm].reduce((sum, p) => sum + Number(p.price), 0);
      isOverBudget = totalCost > budgetMax;

      prodData = { am, pm, totalCost };
    }
  }

  const confirmSkip = () => {
    const updated = [...new Set([...localSkipped, skipPopup])];
    setLocalSkipped(updated);
    setUserData(prev => ({ ...prev, skippedSteps: updated }));
    setSkipPopup(null);
  };

  const handleSave = async () => {
    const routine = isNatural
      ? { mode: 'natural', am: natData.am, pm: natData.pm, planType }
      : { mode: 'product', am: prodData.am, pm: prodData.pm, totalCost: prodData.totalCost, budget };
    setUserData(prev => ({ ...prev, routine, skippedSteps: localSkipped }));

    // Await the fetch so it doesn't get cancelled when component unmounts
    const token = localStorage.getItem('skinzy_token');
    if (token) {
      try {
        await fetch('http://localhost:3001/api/save-routine', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify({ routine, mode: isNatural ? 'natural' : 'product', budget }),
        });
      } catch (e) {
        console.error("Save routine error:", e);
      }
    }

    navigate('/dashboard');
  };

  const prodTabs = ['am', 'pm'];
  const tabs = isNatural ? natTabs : prodTabs;

  const tabLabel = { am: 'Morning', pm: 'Night', weekend: 'Weekend', monthly: 'Monthly Plan' };
  const tabIcon = { am: <Sun size={15} />, pm: <Moon size={15} />, weekend: <span>🎭</span>, monthly: <span>🗓️</span> };

  return (
    <div style={{ minHeight: '100vh', background: '#FBF9F4', padding: '52px 20px' }}>
      <div style={{ maxWidth: '820px', margin: '0 auto' }}>

        {/* Header */}
        <motion.div initial={{ y: -16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: accentColor + '14', borderRadius: '99px', padding: '6px 18px', marginBottom: '14px', border: `1px solid ${accentColor}25` }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 700, color: accentColor, letterSpacing: '1px', textTransform: 'uppercase' }}>{modeLabel}</span>
          </div>
          <h1 style={{ fontSize: '2.2rem', fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 800, color: '#1A1C1E', marginBottom: '8px' }}>Your Personalized Routine</h1>
          <p style={{ color: '#5C635B', fontSize: '0.93rem' }}>
            <strong>{skinType}</strong> skin
            {concerns.length > 0 && <span> · Targeting: <strong style={{ color: accentColor }}>{concerns[0]}</strong></span>}
            {!isNatural && <span> · Budget: <strong>{budget}</strong></span>}
          </p>
          {!isNatural && prodData && (
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginTop: '10px', padding: '7px 18px', borderRadius: '99px', background: isOverBudget ? '#FDE8E8' : '#EAF2E3', border: `1px solid ${isOverBudget ? '#F5C6C6' : '#C8DFC0'}` }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: isOverBudget ? '#C0392B' : '#2A4D37' }}>
                {isOverBudget ? '⚠️' : '✅'} Total Routine Cost: ₹{prodData.totalCost}
                {isOverBudget && ` (over ₹${budgetMax} limit — skip optional steps)`}
              </span>
            </div>
          )}
        </motion.div>

        {/* Tab bar */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
          <div style={{ background: 'white', borderRadius: '14px', padding: '5px', display: 'flex', gap: '4px', boxShadow: '0 4px 14px rgba(0,0,0,0.06)', border: '1px solid #F0EDE6' }}>
            {tabs.map(t => (
              <button key={t} onClick={() => setTab(t)}
                style={{ padding: '10px 22px', borderRadius: '10px', background: tab === t ? accentColor : 'transparent', color: tab === t ? 'white' : '#5C635B', fontWeight: 700, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '7px', transition: 'all 0.2s ease', cursor: 'pointer', boxShadow: tab === t ? `0 4px 12px ${accentColor}35` : 'none' }}>
                {tabIcon[t]} {tabLabel[t]}
              </button>
            ))}
          </div>
        </div>

        {/* Summary strip */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '11px 18px', background: 'white', borderRadius: '12px', marginBottom: '18px', border: '1px solid #F0EDE6' }}>
          <span style={{ fontWeight: 700, color: '#1A1C1E', fontSize: '0.9rem' }}>{tabLabel[tab]} Routine</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#5C635B' }}>
            <Clock size={13} />
            <span style={{ fontSize: '0.8rem' }}>{tab === 'am' ? '5–8 min' : tab === 'pm' ? '8–12 min' : '15–20 min'}</span>
          </div>
        </div>

        {/* ── NATURAL CONTENT ── */}
        <AnimatePresence mode="wait">
          {isNatural && (
            <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              {tab === 'am' && natData.am.length === 0 && <p style={{color:'red'}}>DEBUG: AM Routine is empty. Recs length: {recs?.length}. raw: {JSON.stringify(recs)}</p>}
              {tab === 'am' && natData.am.map((item, i) => <NatCard key={i} item={item} i={i} isAI={item.source === 'ai'} />)}
              {tab === 'pm' && natData.pm.length === 0 && <p style={{color:'red'}}>DEBUG: PM Routine is empty</p>}
              {tab === 'pm' && natData.pm.map((item, i) => <NatCard key={i} item={item} i={i} isAI={item.source === 'ai'} />)}
              {tab === 'weekend' && weekendMasks && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  {[{ day: 'Saturday 🧖‍♀️', data: weekendMasks.sat }, { day: 'Sunday 🌸', data: weekendMasks.sun }].map(({ day, data }) => (
                    <div key={day} style={{ background: 'white', borderRadius: '18px', padding: '22px', border: '1.5px solid #C8DFC0' }}>
                      <p style={{ fontSize: '0.78rem', fontWeight: 700, color: '#2A4D37', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>{day}</p>
                      <div style={{ fontSize: '2rem', marginBottom: '10px' }}>{data.emoji}</div>
                      <h4 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, fontSize: '1rem', color: '#1A1C1E', marginBottom: '8px' }}>{data.name}</h4>
                      <p style={{ fontSize: '0.78rem', color: '#2A4D37', fontWeight: 600, marginBottom: '5px' }}>🌿 {data.ingredients}</p>
                      <p style={{ fontSize: '0.78rem', color: '#5C635B', marginBottom: '8px' }}>📋 {data.prep}</p>
                      <div style={{ padding: '6px 10px', background: '#EAF2E320', borderRadius: '8px', borderLeft: '3px solid #2A4D37' }}>
                        <p style={{ fontSize: '0.78rem', color: '#3D6B4F' }}>💡 {data.purpose}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {tab === 'monthly' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {MONTHLY_WEEKS.map((w, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                      style={{ background: 'white', borderRadius: '18px', padding: '20px 22px', border: '1.5px solid #C8DFC0', display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                      <div style={{ width: '52px', height: '52px', borderRadius: '14px', background: '#EAF2E3', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', flexShrink: 0, border: '1px solid #C8DFC0' }}>{w.emoji}</div>
                      <div>
                        <p style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: '#2A4D37', letterSpacing: '1px', marginBottom: '3px' }}>{w.week}</p>
                        <h4 style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700, fontSize: '1rem', color: '#1A1C1E', marginBottom: '5px' }}>{w.theme}</h4>
                        <p style={{ fontSize: '0.82rem', color: '#5C635B', lineHeight: 1.5 }}>{w.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* ── PRODUCT CONTENT ── */}
          {!isNatural && prodData && (
            <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              {(tab === 'am' ? prodData.am : prodData.pm).map((item, i) => (
                <ProdCard key={item.id} item={item} i={i} mode={tab} skipped={localSkipped.includes(item.cat)} onSkip={setSkipPopup} />
              ))}
              {localSkipped.length > 0 && (
                <div style={{ padding: '12px 18px', background: '#FFF8EE', borderRadius: '12px', border: '1px solid #F5DFB0', marginTop: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
                  <p style={{ fontSize: '0.82rem', color: '#B45309', fontWeight: 600 }}>⚡ Skipped steps: {localSkipped.join(', ')}. Cost adjusted.</p>
                  <button onClick={() => { setLocalSkipped([]); setUserData(prev => ({ ...prev, skippedSteps: [] })); }}
                    style={{ padding: '5px 12px', background: '#B45309', color: 'white', borderRadius: '8px', fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer', whiteSpace: 'nowrap' }}>Restore All</button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Coach tip */}
        <div style={{ marginTop: '20px', padding: '13px 18px', background: accentColor + '10', borderRadius: '13px', border: `1px solid ${accentColor}20`, marginBottom: '30px' }}>
          <p style={{ fontSize: '0.83rem', color: accentColor, fontWeight: 600 }}>
            🌟 <strong>Coach Tip:</strong> {tab === 'am'
              ? (isNatural ? 'Always splash cool water before applying remedies. Avoid hot water as it strips natural oils.' : 'Apply products on slightly damp skin — serums absorb better.')
              : (isNatural ? 'Night is skin repair time. Apply thicker oils/creams on damp skin for better absorption.' : 'Double cleanse at night — once to remove SPF, once for a thorough clean.')}
          </p>
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center' }}>
          <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} onClick={handleSave}
            style={{ padding: '16px 48px', background: `linear-gradient(135deg, ${accentColor}, ${isNatural ? '#3D6B4F' : '#5B21B6'})`, color: 'white', borderRadius: '99px', fontSize: '1rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '10px', boxShadow: `0 8px 24px ${accentColor}30`, cursor: 'pointer', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            <Sparkles size={18} /> Save & Go to Dashboard
          </motion.button>
          <p style={{ marginTop: '10px', fontSize: '0.8rem', color: '#8E9B8E' }}>Track and check off each step daily from your dashboard</p>
        </div>
      </div>

      <AnimatePresence>
        {skipPopup && <SkipPopup step={skipPopup} onConfirm={confirmSkip} onCancel={() => setSkipPopup(null)} />}
      </AnimatePresence>
    </div>
  );
};

export default RoutineBuilder;
