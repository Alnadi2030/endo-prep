/* Endo Prep — key charts / infographics (offline, plain HTML).
   Each chart: {id, title, topic, subs:[subtopic names it explains], html, src}.
   Shown from the "Key charts" menu and as links under explanations of questions in the same subtopic. */
'use strict';

const F = (...steps) => `<div class="flow">${steps.join('<div class="arr">▼</div>')}</div>`;
const B = (txt, cls = '') => `<div class="fb ${cls}">${txt}</div>`;
const SPLIT = (...cols) => `<div class="split">${cols.map(c => `<div>${c}</div>`).join('')}</div>`;
const T = (head, rows) => `<table class="ct"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

const CHARTS = [
/* ------------------------------ DIABETES ------------------------------ */
{ id: 'dm-dx', topic: 'Diabetes Mellitus', subs: ['Diagnosis, classification & screening', 'Pathophysiology & general'],
  title: 'Diagnosing diabetes and prediabetes',
  html: T(['Test', 'Normal', 'Prediabetes', 'Diabetes'], [
    ['Fasting plasma glucose', '&lt;5.6 mmol/L<br>(&lt;100 mg/dL)', '5.6–6.9<br>(100–125)', '<b>≥7.0</b><br>(≥126)'],
    ['2-h glucose, 75 g OGTT', '&lt;7.8 (&lt;140)', '7.8–11.0<br>(140–199)', '<b>≥11.1</b><br>(≥200)'],
    ['HbA1c', '&lt;5.7%<br>(&lt;39 mmol/mol)', '5.7–6.4%<br>(39–47)', '<b>≥6.5%</b><br>(≥48)'],
    ['Random glucose', '—', '—', '<b>≥11.1 (≥200)</b> + classic symptoms or crisis']]) +
    `<ul class="cl"><li>Without unequivocal hyperglycaemia, diagnosis needs <b>two abnormal results</b> (same sample or two samples).</li>
    <li>HbA1c is unreliable in anaemia, haemoglobinopathy, pregnancy, recent transfusion, advanced CKD, HIV — use glucose.</li>
    <li>Suspect type 1 / LADA: lean, rapid onset, ketosis → GAD, IA-2, ZnT8 antibodies; C-peptide.</li>
    <li>Suspect MODY: onset &lt;35 y, 3 generations affected, antibody-negative, C-peptide preserved.</li></ul>`,
  src: 'ADA Standards of Care 2025, section 2' },

{ id: 'dm-drugs', topic: 'Diabetes Mellitus', subs: ['Glucose-lowering drugs', 'Chronic complications', 'Special situations (Ramadan, elderly, exercise)'],
  title: 'Type 2 diabetes: choosing glucose-lowering drugs',
  html: F(B('<b>Lifestyle + metformin</b> (if no contraindication) — but organ protection comes first, regardless of HbA1c'),
    SPLIT(B('<b>ASCVD or high CV risk</b><br>GLP-1 RA or SGLT2i with proven CV benefit', 'blue'),
      B('<b>Heart failure</b><br>(HFrEF or HFpEF)<br>SGLT2i', 'blue'),
      B('<b>CKD</b> (eGFR 20–60 or albuminuria)<br>SGLT2i (start if eGFR ≥20) ± GLP-1 RA; add finerenone if albuminuria', 'blue')),
    SPLIT(B('<b>Weight priority</b><br>tirzepatide, semaglutide (highest efficacy)'), B('<b>Avoid hypoglycaemia</b><br>avoid sulfonylurea / insulin'), B('<b>Cost priority</b><br>metformin, sulfonylurea, pioglitazone')),
    B('If HbA1c above target: intensify stepwise. Insulin early if HbA1c &gt;10%, glucose ≥16.7 mmol/L (300 mg/dL), catabolic symptoms or ketosis', 'warn')) +
    `<ul class="cl"><li><b>Metformin:</b> do not start if eGFR 30–45; stop if eGFR &lt;30; hold for iodinated contrast/AKI.</li>
    <li><b>SGLT2i:</b> euglycaemic DKA, genital mycotic infection; stop 3 days before surgery.</li>
    <li><b>GLP-1 RA:</b> avoid with personal/family history of MTC or MEN2; GI effects; pancreatitis.</li>
    <li><b>Pioglitazone:</b> fluid retention — avoid in heart failure; fractures.</li>
    <li><b>Ramadan:</b> pre-Ramadan risk assessment; <b>break the fast</b> if glucose &lt;3.9 mmol/L (70 mg/dL) or &gt;16.7 (300) or unwell; prefer gliclazide over glibenclamide, move the main dose to Iftar; reduce basal insulin 15–30%.</li>
    <li><b>Older adults with complex health:</b> relaxed HbA1c (&lt;8.0% or less strict), avoid hypoglycaemia, deintensify sulfonylurea/insulin.</li></ul>`,
  src: 'ADA Standards of Care 2025, sections 9 and 13; IDF-DAR Ramadan guidelines 2021' },

{ id: 'dm-dka', topic: 'Diabetes Mellitus', subs: ['DKA, HHS & acute care', 'Paediatric diabetes'],
  title: 'DKA: diagnosis and treatment (adults)',
  html: T(['', 'DKA', 'HHS'], [
    ['Glucose', '≥11.1 mmol/L (≥200 mg/dL) or known diabetes', '≥33.3 (≥600)'],
    ['Ketones', 'β-OHB ≥3.0 mmol/L or urine ≥2+', 'β-OHB &lt;3.0'],
    ['Acid–base', 'pH &lt;7.3 and/or HCO₃⁻ &lt;18', 'pH ≥7.3, HCO₃⁻ ≥15'],
    ['Osmolality', 'variable', 'effective osm &gt;300 mOsm/kg']]) +
    F(B('<b>1. Fluids:</b> 0.9% saline or balanced crystalloid 1–1.5 L in the first hour, then by status'),
    B('<b>2. Potassium before insulin</b><br>K⁺ &lt;3.5 → hold insulin, give K⁺ (older guidance: &lt;3.3)<br>K⁺ 3.5–5.0 → add 20–30 mmol per litre of fluid<br>K⁺ &gt;5.0 → no K⁺, recheck every 2 h', 'warn'),
    B('<b>3. Insulin:</b> IV regular insulin 0.1 U/kg/h (bolus optional)'),
    B('<b>4. When glucose &lt;13.9 mmol/L (250 mg/dL):</b> add 5–10% dextrose, reduce insulin to 0.05 U/kg/h — keep insulin running until ketones clear'),
    B('<b>Resolution:</b> pH ≥7.3, HCO₃⁻ ≥18, β-OHB &lt;0.6 mmol/L → give SC basal insulin <b>1–2 h before</b> stopping the infusion', 'ok')) +
    `<ul class="cl"><li>Bicarbonate only if pH &lt;7.0. Phosphate only if &lt;1.0 mg/dL, cardiac or respiratory compromise.</li>
    <li>Children: slower fluids, no insulin bolus, watch for <b>cerebral oedema</b> (headache, bradycardia, falling GCS) → mannitol or hypertonic saline.</li>
    <li>SGLT2i can cause <b>euglycaemic DKA</b> (glucose &lt;13.9).</li></ul>`,
  src: 'ADA/EASD/JBDS/AACE consensus on hyperglycaemic crises 2024; ISPAD 2022' },

{ id: 'dm-hypo', topic: 'Diabetes Mellitus', subs: ['Hypoglycaemia & insulinoma', 'Insulin & technology'],
  title: 'Hypoglycaemia: treatment and work-up',
  html: T(['Level', 'Definition'], [['1', '&lt;3.9 mmol/L (&lt;70 mg/dL) and ≥3.0'], ['2', '&lt;3.0 mmol/L (&lt;54 mg/dL)'], ['3 (severe)', 'altered mental/physical state needing help from another person']]) +
    F(B('<b>Conscious:</b> 15–20 g fast glucose → recheck after 15 min → repeat if still &lt;3.9 → then a snack/meal'),
      B('<b>Unconscious / cannot swallow:</b> glucagon 1 mg IM/SC or 3 mg nasal; in hospital IV dextrose (e.g. 100 mL 20% or 50 mL 50%)', 'bad')) +
    '<h4>No diabetes? Whipple triad → test during the episode (glucose &lt;3.0 mmol/L)</h4>' +
    T(['Cause', 'Insulin', 'C-peptide', 'Proinsulin', 'β-OHB', 'Sulfonylurea screen'], [
      ['Insulinoma', '↑', '↑', '↑', '↓', 'negative'],
      ['Sulfonylurea / glinide', '↑', '↑', '↑', '↓', '<b>positive</b>'],
      ['Exogenous insulin', '↑↑', '<b>↓</b>', '↓', '↓', 'negative'],
      ['IGF-2 tumour (non-islet)', '↓', '↓', '↓', '↓', 'negative'],
      ['Fasting / alcohol / adrenal insufficiency', '↓', '↓', '↓', '↑', 'negative']]) +
    `<p class="muted">Endogenous hyperinsulinism cut-offs: insulin ≥3 µU/mL, C-peptide ≥0.6 ng/mL (0.2 nmol/L), proinsulin ≥5 pmol/L, β-OHB ≤2.7 mmol/L, glucose rise ≥1.4 mmol/L (25 mg/dL) after glucagon.</p>`,
  src: 'ADA Standards 2025 section 6; Endocrine Society hypoglycaemia guideline 2009' },

{ id: 'dm-gdm', topic: 'Diabetes Mellitus', subs: ['Diabetes in pregnancy'],
  title: 'Diabetes in pregnancy',
  html: F(B('<b>First visit:</b> screen high-risk women for undiagnosed diabetes (standard criteria)'),
    B('<b>24–28 weeks — 75 g OGTT (one-step).</b> GDM if <b>any one</b> value is met:<br>fasting ≥5.1 mmol/L (92 mg/dL) · 1 h ≥10.0 (180) · 2 h ≥8.5 (153)', 'blue'),
    B('<b>Targets:</b> fasting &lt;5.3 (95) · 1 h after meal &lt;7.8 (140) · 2 h &lt;6.7 (120). Pre-existing diabetes: HbA1c &lt;6% if no hypoglycaemia'),
    B('<b>Treatment:</b> diet and activity → <b>insulin is first-line drug</b> (metformin and glyburide cross the placenta)', 'warn'),
    B('<b>After delivery:</b> 75 g OGTT at 4–12 weeks; then screen every 1–3 years for life', 'ok')) +
    `<ul class="cl"><li>Pre-existing diabetes: HbA1c &lt;6.5% before conception, folic acid; stop ACE inhibitors/ARBs and statins; low-dose aspirin from 12–16 weeks.</li>
    <li>Infant of a diabetic mother: macrosomia, neonatal hypoglycaemia, hypocalcaemia, polycythaemia, RDS; caudal regression with poor early control.</li></ul>`,
  src: 'ADA Standards of Care 2025, section 15' },

/* ------------------------------ THYROID ------------------------------ */
{ id: 'th-tft', topic: 'Thyroid Disorders', subs: ['Thyroid physiology & tests', 'Hypothyroidism', 'Hyperthyroidism & Graves'],
  title: 'Reading thyroid function tests',
  html: T(['TSH', 'Free T4', 'Free T3', 'Most likely'], [
    ['↑', '↓', '↓/N', 'Primary hypothyroidism (Hashimoto, post-RAI/surgery)'],
    ['↑', 'N', 'N', 'Subclinical hypothyroidism'],
    ['↓', '↑', '↑', 'Primary hyperthyroidism'],
    ['↓', 'N', '↑', 'T3-toxicosis (early Graves, toxic nodule)'],
    ['↓', 'N', 'N', 'Subclinical hyperthyroidism (or recovery, steroids, dopamine)'],
    ['↓ or N', '↓', '↓', 'Central hypothyroidism or non-thyroidal illness'],
    ['N or ↑', '↑', '↑', 'TSH-oma or thyroid hormone resistance (check assay interference first)']]) +
    `<ul class="cl"><li>Central hypothyroidism: <b>TSH cannot be used</b> to adjust levothyroxine — use free T4.</li>
    <li>Biotin (≥5 mg/day) can falsely give a "hyperthyroid" pattern — stop 2 days before testing.</li>
    <li>Sick euthyroid: low T3 first, then low T4 in severe illness; TSH normal or low — do not treat.</li>
    <li>Estrogen/pregnancy ↑ TBG → total T4 ↑, free T4 normal. Low albumin/liver failure/nephrotic → total T4 ↓.</li></ul>`,
  src: 'ATA hypothyroidism guideline 2014; ATA hyperthyroidism guideline 2016' },

{ id: 'th-toxic', topic: 'Thyroid Disorders', subs: ['Hyperthyroidism & Graves', 'Thyroiditis', 'Thyroid emergencies'],
  title: 'Thyrotoxicosis: find the cause, then treat',
  html: F(B('TSH low + free T4 and/or T3 high'),
    B('<b>TRAb (TSH-receptor antibody)</b> positive → <b>Graves</b>'),
    B('TRAb negative or unclear → <b>radioiodine uptake / Tc scan</b>'),
    SPLIT(B('<b>High, diffuse</b><br>Graves', 'blue'), B('<b>High, focal / patchy</b><br>Toxic adenoma or toxic multinodular goitre', 'blue'),
      B('<b>Low uptake</b><br>Thyroiditis (painful subacute: ESR ↑; painless; postpartum), iodine excess/amiodarone, exogenous T4 (thyroglobulin ↓)', 'warn'))) +
    T(['Treatment', 'Use / caution'], [
      ['β-blocker', 'symptoms in all causes; only treatment needed in thyroiditis (+ NSAID/prednisolone if painful)'],
      ['Methimazole / carbimazole', 'first-line for Graves; 12–18 months. <b>PTU</b> only in 1st trimester and thyroid storm'],
      ['Radioiodine', 'not in pregnancy/breastfeeding; avoid with active moderate–severe orbitopathy (steroid cover if mild)'],
      ['Surgery', 'large goitre, compression, suspicious nodule, pregnancy (2nd trimester), severe orbitopathy']]) +
    `<p class="muted">Agranulocytosis on thionamides: sore throat + fever → stop drug, check neutrophils. <b>Thyroid storm</b> (Burch–Wartofsky ≥45): PTU → iodine <b>≥1 h after</b> PTU → hydrocortisone → propranolol → treat trigger.</p>`,
  src: 'ATA hyperthyroidism guideline 2016; ETA Graves guideline 2018' },

{ id: 'th-nodule', topic: 'Thyroid Disorders', subs: ['Nodules & thyroid cancer', 'Thyroid surgery & anatomy'],
  title: 'Thyroid nodule: TSH → ultrasound → FNA → Bethesda',
  html: F(B('Nodule found → <b>TSH</b>'),
    SPLIT(B('<b>TSH low</b> → radionuclide scan<br>"hot" nodule → rarely malignant, <b>no FNA</b>; treat hyperthyroidism', 'ok'),
      B('<b>TSH normal/high</b> → neck ultrasound with lymph nodes')),
    B('<b>FNA size thresholds by ultrasound pattern</b><br>High or intermediate suspicion ≥1 cm · Low suspicion ≥1.5 cm · Very low (spongiform) ≥2 cm or observe · Pure cyst: no FNA · Suspicious lymph node: FNA')) +
    T(['Bethesda', 'Risk of malignancy', 'Next step'], [
      ['I Non-diagnostic', '≈13%', 'repeat US-guided FNA'],
      ['II Benign', '≈4%', 'ultrasound follow-up'],
      ['III AUS', '≈22%', 'repeat FNA, molecular test, or lobectomy'],
      ['IV Follicular neoplasm', '≈30%', 'molecular test or diagnostic lobectomy'],
      ['V Suspicious for malignancy', '≈74%', 'surgery'],
      ['VI Malignant', '≈97%', 'surgery (lobectomy for low-risk 1–4 cm PTC; total if &gt;4 cm, extrathyroidal extension, nodes or metastases)']]) +
    `<ul class="cl"><li>Papillary: Orphan Annie nuclei, psammoma bodies, BRAF V600E, lymphatic spread. Follicular: capsular/vascular invasion, haematogenous spread (cannot be diagnosed on FNA).</li>
    <li>Medullary: C cells, calcitonin + CEA, amyloid stroma, RET → <b>exclude phaeochromocytoma before surgery</b>; RAI does not work.</li>
    <li>Anaplastic: elderly, rapidly growing; test BRAF. After total thyroidectomy for DTC: thyroglobulin is the tumour marker.</li></ul>`,
  src: 'ATA thyroid nodule & DTC guideline 2015; Bethesda System 2023 (3rd ed.)' },

{ id: 'th-preg', topic: 'Thyroid Disorders', subs: ['Thyroid in pregnancy'],
  title: 'Thyroid disease in pregnancy',
  html: SPLIT(
    B('<b>Hypothyroidism</b><br>Use trimester-specific TSH ranges (if unavailable, upper limit ≈4.0 mIU/L).<br>Already on levothyroxine: <b>increase dose by 20–30%</b> (≈2 extra doses/week) as soon as pregnancy is confirmed; target TSH &lt;2.5.<br>Check TSH every 4 weeks until mid-pregnancy.', 'blue'),
    B('<b>Thyrotoxicosis</b><br>hCG-mediated gestational thyrotoxicosis: hyperemesis, no goitre/orbitopathy, TRAb negative → supportive, <b>no antithyroid drugs</b>.<br>Graves: PTU in 1st trimester, then methimazole; lowest dose, keep free T4 at upper limit of normal. <b>No radioiodine.</b><br>TRAb &gt;3× ULN → fetal monitoring.', 'warn')) +
    `<ul class="cl"><li>Postpartum thyroiditis: 2–6 months after delivery, TPO-positive women; hyperthyroid phase → β-blocker only; hypothyroid phase → levothyroxine if symptomatic or planning pregnancy.</li>
    <li>Methimazole embryopathy (aplasia cutis, choanal atresia) vs PTU hepatotoxicity — reason for the trimester switch.</li></ul>`,
  src: 'ATA pregnancy & postpartum thyroid guideline 2017' },

/* ------------------------------ PITUITARY ------------------------------ */
{ id: 'pt-prl', topic: 'Hypothalamus and Pituitary Disorders', subs: ['Prolactin', 'Pituitary tumours & imaging'],
  title: 'High prolactin: exclude causes, then treat',
  html: F(B('<b>Exclude first:</b> pregnancy · drugs (antipsychotics, metoclopramide, domperidone, verapamil, opioids, SSRIs) · primary hypothyroidism · CKD · cirrhosis · chest-wall lesion · stress/venepuncture'),
    B('Asymptomatic, mildly raised → check <b>macroprolactin</b>'),
    B('Then <b>pituitary MRI</b>'),
    SPLIT(B('<b>Prolactin &gt;250 µg/L (≈5,000 mU/L)</b><br>almost always prolactinoma', 'blue'),
      B('<b>Large adenoma but prolactin only mildly high</b><br>Hook effect → dilute sample<br>or stalk effect (non-functioning adenoma; prolactin usually &lt;100 µg/L ≈2,000 mU/L)', 'warn')),
    B('<b>Cabergoline first-line</b> — even macroadenoma with visual-field loss. Surgery for intolerance/resistance or apoplexy.', 'ok')) +
    `<p class="muted">1 µg/L ≈ 21 mU/L. Pregnancy: stop dopamine agonist for microadenoma; macroadenoma → visual fields each trimester.</p>`,
  src: 'Endocrine Society hyperprolactinaemia guideline 2011; Pituitary Society consensus 2023' },

{ id: 'pt-water', topic: 'Hypothalamus and Pituitary Disorders', subs: ['Water & sodium (DI, SIADH)'],
  title: 'Polyuria (AVP deficiency / resistance) and SIADH',
  html: F(B('Polyuria &gt;3 L/day (&gt;50 mL/kg) → exclude glucose, high calcium, low potassium, diuretics'),
    B('<b>Hypertonic saline–stimulated copeptin</b> (preferred): &gt;6.4 pmol/L → primary polydipsia; ≤6.4 → central DI. Basal copeptin &gt;21.4 pmol/L without thirsting → nephrogenic DI')) +
    T(['Water deprivation test', 'Urine osm after deprivation', 'After desmopressin'], [
      ['Primary polydipsia', '&gt;600–800 mOsm/kg', 'little change'],
      ['Central DI (AVP deficiency)', '&lt;300', 'rises &gt;50%'],
      ['Nephrogenic DI (AVP resistance)', '&lt;300', 'rises &lt;50% (often &lt;10%)']]) +
    '<h4>SIADH — diagnosis</h4>' +
    `<ul class="cl"><li>Hypotonic hyponatraemia (serum osm &lt;275), urine osm &gt;100, urine Na &gt;30 mmol/L, clinically euvolaemic.</li>
    <li>Normal thyroid and adrenal function, no recent diuretics.</li>
    <li>Treatment: fluid restriction → urea or tolvaptan. <b>Severe symptoms:</b> 150 mL 3% saline over 20 min (repeat ×2–3) aiming +5 mmol/L.</li>
    <li><b>Limit correction to &lt;10 mmol/L in 24 h</b> (&lt;8 if high risk) to avoid osmotic demyelination.</li></ul>`,
  src: 'European hyponatraemia guideline 2014; AVP-D/AVP-R nomenclature 2022; Fenske NEJM 2018' },

{ id: 'pt-hypopit', topic: 'Hypothalamus and Pituitary Disorders', subs: ['Hypopituitarism & apoplexy', 'Acromegaly & GH', 'Cushing disease', 'Hypothalamic & pituitary physiology', 'Pituitary tumours & imaging'],
  title: 'Pituitary: hypopituitarism, apoplexy, acromegaly',
  html: SPLIT(
    B('<b>Hypopituitarism</b><br>Typical order of loss: GH → LH/FSH → TSH → ACTH.<br><b>Replace cortisol before thyroxine</b> (thyroxine first can precipitate adrenal crisis).<br>Central hypothyroidism: monitor free T4, not TSH.<br>Sheehan: postpartum haemorrhage → failure to lactate, amenorrhoea.', 'blue'),
    B('<b>Pituitary apoplexy</b><br>Sudden headache, visual loss, ophthalmoplegia, collapse.<br><b>Hydrocortisone 100 mg IV immediately</b>, then MRI; urgent surgery if worsening vision or consciousness.', 'bad'),
    B('<b>Acromegaly</b><br>Screen: IGF-1.<br>Confirm: GH not suppressed &lt;1 µg/L (&lt;0.4 with sensitive assays) on 75 g OGTT.<br>Treat: transsphenoidal surgery → somatostatin analogue / pegvisomant / radiotherapy.<br>Main cause of death: cardiovascular.', 'warn')) +
    `<p class="muted">Cushing disease (pituitary ACTH) — see the Cushing chart. Craniopharyngioma: children, calcified suprasellar mass, growth failure, DI, bitemporal hemianopia.</p>`,
  src: 'Endocrine Society hypopituitarism guideline 2016; acromegaly guideline 2014 / consensus 2021' },

/* ------------------------------ ADRENAL ------------------------------ */
{ id: 'ad-cushing', topic: 'Adrenal Disorders', subs: ['Cushing syndrome', 'Adrenal physiology & steroids'],
  title: 'Cushing syndrome: confirm, then localise',
  html: F(B('Exclude exogenous glucocorticoids (oral, inhaled, injected, topical) and pseudo-Cushing states (alcohol, depression, severe obesity)'),
    B('<b>Screen with two tests</b><br>1 mg overnight dexamethasone (cortisol &gt;50 nmol/L / 1.8 µg/dL = abnormal) · late-night salivary cortisol ×2 · 24-h urinary free cortisol ×2'),
    B('Confirmed → <b>morning plasma ACTH</b>'),
    SPLIT(B('<b>ACTH &lt;10 pg/mL (2 pmol/L)</b><br>ACTH-independent → adrenal CT (adenoma, carcinoma, bilateral hyperplasia)', 'blue'),
      B('<b>ACTH &gt;20 pg/mL (4 pmol/L)</b><br>ACTH-dependent → pituitary MRI<br>Adenoma ≥10 mm + concordant tests → pituitary surgery<br>&lt;6 mm / none / equivocal → <b>IPSS</b> (central:peripheral ACTH ≥2 basal, ≥3 after CRH/desmopressin = pituitary)', 'blue')),
    B('IPSS negative → ectopic ACTH (small-cell lung, bronchial/thymic carcinoid, pancreatic NET) → CT chest/abdomen, Ga-68 DOTATATE PET', 'warn')) +
    `<p class="muted">Ectopic ACTH: very high ACTH, severe hypokalaemia, rapid onset, few cushingoid features.</p>`,
  src: 'Endocrine Society Cushing guideline 2008; Pituitary Society consensus 2021' },

{ id: 'ad-ai', topic: 'Adrenal Disorders', subs: ['Adrenal insufficiency', 'Congenital adrenal hyperplasia'],
  title: 'Adrenal insufficiency and adrenal crisis',
  html: '<div class="fb bad"><b>Adrenal crisis</b> (hypotension, vomiting, hyponatraemia, hyperkalaemia): take blood for cortisol/ACTH if possible but <b>do not wait</b> → <b>hydrocortisone 100 mg IV</b>, then 200 mg/24 h + 1 L 0.9% saline in the first hour</div>' +
    F(B('<b>Morning cortisol</b>: &lt;140 nmol/L (5 µg/dL) strongly suggests AI; &gt;400–500 (≈15–18 µg/dL) makes AI unlikely'),
      B('<b>Short Synacthen test</b> (250 µg): peak cortisol &lt;500 nmol/L (18 µg/dL) at 30/60 min = AI<br>(newer immunoassays/LC-MS: lower cut-off ≈ 400–430 nmol/L)'),
      B('<b>ACTH</b>'),
      SPLIT(B('<b>ACTH high → primary</b> (Addison)<br>renin ↑, aldosterone ↓, K⁺ ↑, pigmentation<br>21-hydroxylase antibodies; CT if negative (TB, haemorrhage, metastases); VLCFA in young men', 'blue'),
        B('<b>ACTH low/normal → secondary</b><br>aldosterone preserved, no hyperkalaemia, no pigmentation<br>pituitary MRI + other axes; commonest cause: stopping long-term glucocorticoids', 'blue'))) +
    T(['Maintenance', ''], [['Hydrocortisone', '15–25 mg/day in 2–3 doses (largest in the morning)'], ['Fludrocortisone', '0.05–0.2 mg/day — <b>primary only</b>; adjust by BP, K⁺, renin'], ['Sick-day rules', 'double/triple oral dose with fever; IM 100 mg if vomiting; steroid card; cover surgery']]),
  src: 'Endocrine Society primary adrenal insufficiency guideline 2016; ESE/ES glucocorticoid-induced AI guideline 2024' },

{ id: 'ad-pa', topic: 'Adrenal Disorders', subs: ['Primary aldosteronism'],
  title: 'Primary aldosteronism',
  html: F(B('<b>Screen</b>: hypertension (newer guidance: all hypertensives), especially resistant HTN, hypokalaemia, adrenal incidentaloma, AF, OSA, family history of early stroke'),
    B('<b>Aldosterone-to-renin ratio</b>: aldosterone (ng/dL) / PRA (ng/mL/h) &gt;20–30 with aldosterone ≥10 ng/dL. Correct hypokalaemia first; MRAs ideally stopped'),
    B('<b>Confirm</b> — saline infusion (aldosterone &gt;10 ng/dL after = PA), captopril, oral salt or fludrocortisone test.<br>Skip confirmation if: spontaneous hypokalaemia + renin undetectable + aldosterone &gt;20 ng/dL'),
    B('<b>Adrenal CT</b> (exclude carcinoma)'),
    B('Wants surgery → <b>adrenal vein sampling</b> (may skip if &lt;35 y, florid PA and clear unilateral adenoma)', 'warn'),
    SPLIT(B('<b>Unilateral</b> → laparoscopic adrenalectomy', 'ok'), B('<b>Bilateral</b> → MRA: spironolactone (eplerenone if gynaecomastia)', 'ok'))),
  src: 'Endocrine Society PA guideline 2016 (update 2025)' },

{ id: 'ad-pheo', topic: 'Adrenal Disorders', subs: ['Pheochromocytoma & paraganglioma', 'MEN & genetic syndromes'],
  title: 'Phaeochromocytoma / paraganglioma',
  html: F(B('<b>Biochemistry first:</b> plasma free metanephrines (supine) or 24-h urine fractionated metanephrines. &gt;3× upper limit is highly suggestive'),
    B('<b>Imaging:</b> CT abdomen/pelvis (MRI in children, pregnancy, metastatic disease). Functional imaging (Ga-68 DOTATATE PET) if large, extra-adrenal or metastatic risk'),
    B('<b>Genetic testing for everyone</b> (≈35–40% hereditary: SDHx, VHL, RET/MEN2, NF1)'),
    B('<b>Pre-operative:</b> α-blocker (doxazosin or phenoxybenzamine) for 7–14 days + high-salt diet and fluids → β-blocker <b>only after α-blockade</b>', 'bad'),
    B('<b>After surgery:</b> watch for hypotension and hypoglycaemia; metanephrines at 2–6 weeks, then yearly for life', 'ok')) +
    T(['Syndrome', 'Features'], [['MEN 1 (MENIN)', 'Parathyroid (≈95%, usually the first), pancreatic NET (gastrinoma, insulinoma), pituitary adenoma'], ['MEN 2A (RET)', 'Medullary thyroid cancer, phaeochromocytoma, hyperparathyroidism'], ['MEN 2B (RET M918T)', 'MTC (early, aggressive), phaeochromocytoma, mucosal neuromas, marfanoid habitus'], ['VHL', 'Phaeochromocytoma, haemangioblastoma, renal cell cancer']]),
  src: 'Endocrine Society phaeochromocytoma guideline 2014; ATA MTC guideline 2015' },

{ id: 'ad-inc', topic: 'Adrenal Disorders', subs: ['Incidentaloma & adrenal cancer'],
  title: 'Adrenal incidentaloma',
  html: SPLIT(
    F(B('<b>Is it malignant?</b>'), B('Unenhanced CT <b>≤10 HU</b> and homogeneous → benign adenoma; no more imaging if &lt;4 cm', 'ok'),
      B('&gt;10 HU / heterogeneous → MRI chemical shift, washout CT or FDG-PET; or surgery / repeat imaging in 6–12 months', 'warn'),
      B('≥4 cm with indeterminate features → consider surgery', 'bad')),
    F(B('<b>Is it functioning?</b>'), B('<b>Everyone:</b> 1 mg dexamethasone test<br>≤50 nmol/L (1.8 µg/dL) normal · 51–138 possible autonomous cortisol secretion · &gt;138 (5 µg/dL) autonomous'),
      B('<b>Metanephrines</b> if HU &gt;10'), B('<b>Aldosterone/renin</b> if hypertension or hypokalaemia'), B('Sex steroids / precursors if adrenocortical carcinoma suspected'))) +
    `<p class="muted">Adrenocortical carcinoma: large (&gt;4–6 cm), heterogeneous, high HU, delayed washout, often secretes cortisol + androgens; treatment: complete resection, mitotane.</p>`,
  src: 'ESE/ENSAT adrenal incidentaloma guideline 2023' },

/* ------------------------------ BONE / CALCIUM ------------------------------ */
{ id: 'bn-hyperca', topic: 'Parathyroid / Metabolic Bone Diseases', subs: ['Hypercalcaemia & hyperparathyroidism', 'Calcium physiology'],
  title: 'Hypercalcaemia: start with PTH',
  html: F(B('Confirm: albumin-corrected or ionised calcium'), B('<b>PTH</b>'),
    SPLIT(B('<b>PTH high or inappropriately normal</b><br>Primary hyperparathyroidism<br>vs <b>FHH</b>: urine Ca/Cr clearance ratio &lt;0.01 suggests FHH (no surgery)<br>also lithium, thiazides, tertiary HPT', 'blue'),
      B('<b>PTH suppressed</b><br>PTHrP → malignancy (humoral)<br>1,25(OH)₂D → granuloma (sarcoid, TB), lymphoma<br>25(OH)D → vitamin D intoxication<br>SPEP / free light chains → myeloma<br>also thyrotoxicosis, vitamin A, milk-alkali, immobilisation', 'blue'))) +
    T(['Parathyroidectomy in asymptomatic PHPT if any of:', ''], [['Serum calcium', '&gt;0.25 mmol/L (1 mg/dL) above upper limit'], ['Bone', 'T-score ≤−2.5 at any site or vertebral fracture'], ['Kidney', 'eGFR &lt;60, stones/nephrocalcinosis, hypercalciuria'], ['Age', '&lt;50 years']]) +
    `<p class="muted"><b>Severe hypercalcaemia</b> (&gt;3.5 mmol/L / 14 mg/dL): IV saline → calcitonin (fast, short-lived) → zoledronic acid (denosumab if renal failure); glucocorticoids if 1,25D-mediated; dialysis if refractory. Localise before surgery: sestamibi ± ultrasound / 4D-CT.</p>`,
  src: 'Fifth International Workshop on asymptomatic PHPT 2022; Endocrine Society hypercalcaemia of malignancy guideline 2023' },

{ id: 'bn-hypoca', topic: 'Parathyroid / Metabolic Bone Diseases', subs: ['Hypocalcaemia & hypoparathyroidism', 'Vitamin D, rickets & osteomalacia', 'CKD-mineral bone disorder'],
  title: 'Hypocalcaemia, vitamin D and CKD bone disease',
  html: '<div class="fb">Corrected Ca (mmol/L) = measured + 0.02 × (40 − albumin g/L)<br>Corrected Ca (mg/dL) = measured + 0.8 × (4.0 − albumin g/dL)</div>' +
    T(['Cause', 'PTH', 'Phosphate', 'Other clues'], [
      ['Hypoparathyroidism (post-surgical, autoimmune)', '↓ / inappropriately N', '↑', 'recent neck surgery'],
      ['Magnesium deficiency', '↓ / N', 'N', 'PPIs, diuretics, alcohol — correct Mg first'],
      ['Vitamin D deficiency', '↑', '↓', '25(OH)D low, ALP ↑'],
      ['CKD', '↑', '↑', 'low 1,25D, eGFR ↓'],
      ['Pseudohypoparathyroidism', '↑', '↑', 'PTH resistance; Albright osteodystrophy (short 4th/5th metacarpals)'],
      ['Hungry bone syndrome', '↑ / N', '↓', 'after parathyroidectomy']]) +
    `<ul class="cl"><li><b>Acute symptomatic</b> (tetany, seizures, long QT): 10% calcium gluconate 10–20 mL IV over 10 min, then infusion; correct magnesium.</li>
    <li><b>Chronic hypoparathyroidism:</b> calcium + active vitamin D (calcitriol/alfacalcidol), aim for low-normal calcium; PTH replacement if not controlled.</li>
    <li><b>Rickets/osteomalacia:</b> nutritional (low 25D, high PTH, high ALP) vs <b>X-linked hypophosphataemic</b> (low phosphate, high FGF23, normal Ca & PTH → phosphate + calcitriol or burosumab).</li>
    <li><b>CKD-MBD:</b> phosphate ↑, 1,25D ↓, secondary HPT; renal osteodystrophy (subperiosteal resorption); tertiary HPT → hypercalcaemia.</li></ul>`,
  src: 'ESE hypoparathyroidism guideline 2015 / international guideline 2022; KDIGO CKD-MBD 2017' },

{ id: 'bn-op', topic: 'Parathyroid / Metabolic Bone Diseases', subs: ['Osteoporosis', 'Paget & other bone disease'],
  title: 'Osteoporosis: who to treat and with what',
  html: T(['T-score (postmenopausal women, men ≥50)', 'Category'], [['≥ −1.0', 'Normal'], ['−1.0 to −2.5', 'Low bone mass (osteopenia)'], ['≤ −2.5', 'Osteoporosis'], ['≤ −2.5 + fragility fracture', 'Severe osteoporosis']]) +
    `<p class="muted">Premenopausal women, men &lt;50, children: use <b>Z-score</b> (≤ −2.0 = below expected range for age).</p>` +
    F(B('<b>Treat if:</b> hip or vertebral fragility fracture (any BMD) · T ≤ −2.5 · osteopenia + FRAX 10-y hip ≥3% or major osteoporotic ≥20%'),
      SPLIT(B('<b>High risk</b><br>oral bisphosphonate (alendronate, risedronate) or zoledronic acid; denosumab', 'blue'),
        B('<b>Very high risk</b> (fracture in last 12 months or on treatment, multiple fractures, T &lt; −3.0, very high FRAX)<br><b>anabolic first</b>: teriparatide, abaloparatide, romosozumab → then antiresorptive', 'warn'))) +
    `<ul class="cl"><li>Bisphosphonates: avoid if eGFR &lt;30–35; drug holiday after 5 y oral / 3 y IV if risk is no longer high.</li>
    <li><b>Denosumab must not be stopped without follow-on</b> (rebound vertebral fractures) → zoledronic acid.</li>
    <li>Romosozumab: 12 months; avoid if MI/stroke in the past year.</li>
    <li>Atypical femoral fracture (thigh pain, lateral cortical thickening): stop bisphosphonate, image both femurs.</li>
    <li>Paget disease: isolated high ALP, bone pain, deafness, enlarged skull/jaw → bone scan + X-ray; zoledronic acid.</li></ul>`,
  src: 'AACE/ACE 2020; Endocrine Society postmenopausal osteoporosis guideline 2019/2020; BHOF 2022' },

/* ------------------------------ LIPIDS / OBESITY ------------------------------ */
{ id: 'lp-ldl', topic: 'Dyslipidemia', subs: ['Risk assessment & targets', 'Lipid-lowering drugs', 'Familial hypercholesterolaemia & Lp(a)', 'Hypertriglyceridaemia'],
  title: 'Lipids: LDL-C goals and treatment ladder',
  html: T(['Risk (ESC/EAS 2019)', 'LDL-C goal'], [
    ['Very high (ASCVD, diabetes with organ damage, eGFR &lt;30, FH with ASCVD)', '<b>&lt;1.4 mmol/L (55 mg/dL)</b> and ≥50% reduction; &lt;1.0 (40) if 2nd event within 2 y'],
    ['High', '&lt;1.8 mmol/L (70 mg/dL) and ≥50% reduction'],
    ['Moderate', '&lt;2.6 mmol/L (100 mg/dL)'],
    ['Low', '&lt;3.0 mmol/L (116 mg/dL)']]) +
    F(B('High-intensity statin to maximum tolerated dose (atorvastatin 40–80, rosuvastatin 20–40)'), B('+ ezetimibe'), B('+ PCSK9 inhibitor (evolocumab, alirocumab) or inclisiran; bempedoic acid if statin-intolerant')) +
    `<ul class="cl"><li><b>FH:</b> LDL-C ≥4.9 mmol/L (190 mg/dL) in adults, tendon xanthomas, premature CAD → Dutch Lipid Clinic score, genetic + cascade testing.</li>
    <li><b>Lp(a):</b> measure once in life; &gt;50 mg/dL (&gt;105 nmol/L) = increased risk.</li>
    <li><b>Triglycerides ≥5.6 mmol/L (500 mg/dL):</b> pancreatitis risk → fibrate, omega-3, very-low-fat diet (if ≥10 mmol/L), treat alcohol/diabetes. TG 1.7–5.6 on statin with ASCVD → icosapent ethyl.</li>
    <li>Statin myopathy: check CK if symptoms; stop if CK &gt;10× ULN; transaminase rise &lt;3× ULN is acceptable.</li></ul>`,
  src: 'ESC/EAS dyslipidaemia guideline 2019 (focused update 2023); ACC/AHA 2018' },

{ id: 'ob', topic: 'Obesity', subs: ['Assessment & comorbidities', 'Obesity drugs & surgery'],
  title: 'Obesity: classification, drugs, surgery',
  html: T(['BMI (kg/m²)', 'Class', 'Asian cut-offs'], [['25–29.9', 'Overweight', '≥23'], ['30–34.9', 'Obesity class I', '≥27.5'], ['35–39.9', 'Class II', ''], ['≥40', 'Class III', '']]) +
    SPLIT(B('<b>Drugs</b>: BMI ≥30, or ≥27 with a weight-related comorbidity<br>tirzepatide (~20% loss) · semaglutide 2.4 mg (~15%) · liraglutide 3 mg · phentermine/topiramate · naltrexone/bupropion · orlistat', 'blue'),
      B('<b>Metabolic/bariatric surgery</b>: BMI ≥35 regardless of comorbidity; BMI 30–34.9 with metabolic disease (e.g. type 2 diabetes); lower thresholds in Asians', 'blue')) +
    `<ul class="cl"><li>5–10% weight loss improves glucose, BP and lipids; ≥15% can bring remission of type 2 diabetes.</li>
    <li>Screen for type 2 diabetes, dyslipidaemia, hypertension, MASLD, OSA, PCOS, depression.</li>
    <li>Weight usually returns after stopping GLP-1 RA — chronic disease, chronic treatment.</li>
    <li>Monogenic obesity: early-onset severe obesity with hyperphagia (MC4R, leptin, POMC — red hair, low cortisol).</li></ul>`,
  src: 'AACE obesity guideline 2016; ASMBS/IFSO 2022; ADA Standards 2025 section 8' },

/* ------------------------------ REPRODUCTIVE / PEDS ------------------------------ */
{ id: 'rp-amen', topic: 'Reproductive Endocrinology', subs: ['Amenorrhoea & ovarian insufficiency', 'PCOS & hirsutism', 'Contraception & reproductive physiology', 'Infertility & ovulation induction', 'Menopause & HRT'],
  title: 'Amenorrhoea and PCOS',
  html: F(B('<b>Pregnancy test first</b> → TSH, prolactin, FSH/LH, oestradiol (+ testosterone if hirsute)'),
    SPLIT(B('<b>FSH high</b> (&gt;25 IU/L)<br>Premature ovarian insufficiency (&lt;40 y)<br>karyotype (Turner), FMR1 premutation, adrenal/thyroid antibodies → HRT until ~51', 'blue'),
      B('<b>FSH low/normal, oestradiol low</b><br>Functional hypothalamic (low weight, exercise, stress) or pituitary lesion → MRI', 'blue'),
      B('<b>Normal FSH + androgen excess</b><br>PCOS (exclude NCCAH: 17-OHP; Cushing; androgen-secreting tumour if rapid virilisation)', 'blue')),
    B('<b>Primary amenorrhoea</b> (no menses by 15 y): uterus present? Absent → Müllerian agenesis (46,XX, normal testosterone) vs androgen insensitivity (46,XY, male-range testosterone)', 'warn')) +
    `<h4>PCOS — Rotterdam: 2 of 3</h4><ul class="cl"><li>Oligo/anovulation · clinical or biochemical hyperandrogenism · polycystic ovaries on ultrasound (≥20 follicles per ovary) or high AMH (adults only).</li>
    <li>Treatment: lifestyle; combined pill for cycles/hirsutism; metformin for metabolic features; <b>letrozole first-line for ovulation induction</b>. Screen for glucose intolerance, lipids, OSA, depression; endometrial protection.</li>
    <li>Menopause HRT: transdermal oestrogen if VTE risk, migraine, hypertriglyceridaemia, obesity; add progestogen if uterus present.</li></ul>`,
  src: 'International PCOS guideline 2023; ESHRE POI guideline 2024; Endocrine Society menopause guideline 2015' },

{ id: 'pe-puberty', topic: 'Peds Endocrinology', subs: ['Puberty disorders', 'Growth & short stature', 'Disorders of sex development', 'Neonatal & congenital endocrinology', 'Other paediatric endocrinology', 'Male hypogonadism & gynaecomastia'],
  title: 'Puberty and growth',
  html: SPLIT(
    F(B('<b>Precocious puberty</b>: girls breast &lt;8 y · boys testes ≥4 mL &lt;9 y'),
      B('Basal LH &gt;0.3 IU/L or GnRH-stimulated LH rise → <b>central</b> → brain MRI (all boys, girls &lt;6 y) → GnRH agonist', 'blue'),
      B('LH suppressed → <b>peripheral</b>: CAH (17-OHP), adrenal/gonadal tumour, McCune–Albright, hCG tumour, exogenous sex steroids', 'warn')),
    F(B('<b>Delayed puberty</b>: girls no breast by 13 y · boys testes &lt;4 mL by 14 y'),
      B('FSH/LH high → primary gonadal failure → karyotype (Turner 45,X; Klinefelter 47,XXY)', 'blue'),
      B('FSH/LH low → constitutional delay (commonest; delayed bone age, family history) vs hypogonadotropic hypogonadism (Kallmann: anosmia) vs chronic disease', 'blue'))) +
    '<h4>Short stature</h4>' +
    T(['Pattern', 'Bone age', 'Height velocity', 'Think of'], [
      ['Familial short stature', '= chronological', 'normal', 'short parents'],
      ['Constitutional delay', 'delayed', 'normal', 'late puberty in family, catches up'],
      ['Endocrine (GH deficiency, hypothyroidism, Cushing)', 'delayed', '<b>low</b>', 'weight preserved / high for height'],
      ['Nutritional / systemic (coeliac, IBD, CKD)', 'delayed', 'low', 'weight falls first']]) +
    `<p class="muted">Every short girl without an obvious cause → karyotype for Turner. Congenital hypothyroidism: newborn heel-prick TSH (day 2–5), start levothyroxine within 2 weeks.</p>`,
  src: 'Pediatric Endocrine Society / ESPE consensus; ESPE congenital hypothyroidism guideline 2020' },

/* ------------------------------ ETHICS / SAFETY ------------------------------ */
{ id: 'et-safety', topic: 'Professionalism and Ethics', subs: ['Consent & capacity', 'Confidentiality & disclosure', 'Colleagues, impairment & gifts', 'Research & communication', 'Medication safety', 'Errors, incidents & disclosure', 'Infection control & procedures'],
  title: 'Ethics and patient safety essentials',
  html: SPLIT(
    B('<b>Valid consent</b><br>capacity + adequate information (risks, benefits, alternatives, including no treatment) + voluntary; documented.<br><b>Capacity</b>: understand, retain, weigh, communicate the decision — decision-specific.<br>Emergency without capacity: act in best interests.', 'blue'),
    B('<b>Confidentiality — exceptions</b><br>patient consent · legal duty (notifiable disease, court order) · serious risk of harm to others.<br>Share only the minimum necessary. Never post identifiable patient data or photos.', 'blue'),
    B('<b>Impaired colleague / unsafe practice</b><br>Patient safety first → report through the proper channel (department head, physician health programme, regulator). Do not ignore or only confront privately.', 'blue')) +
    SPLIT(B('<b>Medical error</b><br>attend to the patient → disclose honestly and apologise → report in the incident system → root cause analysis focused on <b>systems</b>, not blame', 'warn'),
      B('<b>Safety tools</b><br>two patient identifiers · SBAR handover · <b>read-back</b> of verbal/critical results · surgical time-out · high-alert medicines (insulin, potassium, anticoagulants, opioids) · write "units", never "U" · hand hygiene: WHO 5 moments', 'warn')) +
    `<p class="muted">On the DHA exam, answer according to UAE law and DHA policy (for example, consent for minors and disclosure rules); MedQA ethics items reflect US practice.</p>`,
  src: 'WHO patient safety curriculum; Joint Commission International goals; DHA policies (check current versions on dha.gov.ae)' },
];
