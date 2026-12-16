/* ==========================================================================
   Adinika Healthcare Diagnostic — Shared Organ & Test Catalog Data
   ========================================================================== */

(function (global) {
  "use strict";

  var organs = {
    Heart: {
      key: "Heart",
      label: "Heart & Cardiac Care",
      shortLabel: "Heart",
      eyebrow: "Cardiac Risk & Lipid Screening",
      title: "Heart Health & Cardiac Tests",
      description:
        "Comprehensive lipid panels, cardiac inflammation markers, and vascular risk screenings to protect your heart before symptoms start.",
      prepNote: "Lipid, Homocysteine & Apo panels require 8–10 hours of overnight fasting (plain water allowed).",
      turnaround: "Same Day to 24 hrs",
      accent: "heart"
    },
    Blood: {
      key: "Blood",
      label: "Blood & Infection Tests",
      shortLabel: "Blood",
      eyebrow: "Hematology, Anemia & Fever Panels",
      title: "Blood Counts, Iron & Fever Tests",
      description:
        "Essential hematology, anemia evaluation, and rapid infection screenings including CBC, Dengue NS1, Typhoid, Malaria, and Iron studies.",
      prepNote: "Most blood and fever tests require no fasting. Iron studies require 8–10 hours fasting.",
      turnaround: "Same Day Reporting",
      accent: "blood"
    },
    Diabetes: {
      key: "Diabetes",
      label: "Diabetes & Glucose Care",
      shortLabel: "Diabetes",
      eyebrow: "Glycemic & Insulin Control",
      title: "Diabetes & Blood Sugar Tests",
      description:
        "Monitor both daily blood glucose fluctuations and 3-month HbA1c trends alongside insulin resistance and diabetic kidney screening.",
      prepNote: "Fasting Blood Sugar and Fasting Insulin require 8–10 hours overnight fasting. HbA1c can be taken anytime.",
      turnaround: "Same Day Reporting",
      accent: "diabetes"
    },
    Hormones: {
      key: "Hormones",
      label: "Thyroid & Hormones",
      shortLabel: "Hormones",
      eyebrow: "Endocrine & Metabolic Balance",
      title: "Thyroid & Hormone Profile Tests",
      description:
        "Accurate immunoassay hormone evaluations for thyroid balance, metabolism, fatigue, menstrual health, and adrenal function.",
      prepNote: "Thyroid tests do not require fasting. Morning slots (7–10 AM) are recommended for Cortisol & Prolactin.",
      turnaround: "Same Day to 24 hrs",
      accent: "hormones"
    },
    Organs: {
      key: "Organs",
      label: "Liver, Kidney & Vital Organs",
      shortLabel: "Liver & Kidney",
      eyebrow: "Hepatic, Renal & Pancreatic Function",
      title: "Liver & Kidney Function Tests",
      description:
        "Evaluate liver enzymes, kidney filtration, electrolytes, uric acid, and urinary tract health with automated daily QC analyzers.",
      prepNote: "Most liver, kidney, and urine routine tests can be collected anytime without strict fasting.",
      turnaround: "Same Day Reporting",
      accent: "organs"
    },
    Vitamins: {
      key: "Vitamins",
      label: "Vitamins & Bone Nutrition",
      shortLabel: "Vitamins",
      eyebrow: "Micronutrients, Energy & Bone Strength",
      title: "Vitamin D, B12 & Nutrition Tests",
      description:
        "Targeted micronutrient screening for persistent tiredness, bone pain, hair fall, tingling nerves, and nutritional deficiencies.",
      prepNote: "Vitamin D, B12, and Calcium require no fasting. Folate is best taken after 8 hours fasting.",
      turnaround: "Same Day to 24 hrs",
      accent: "vitamins"
    }
  };

  /* Ordered so the first 12 items form the compact homepage preview */
  var tests = [
    {
      name: "Thyroid Profile (T3, T4, TSH)",
      price: 399,
      category: "Hormones",
      sample: "Blood (Serum)",
      fasting: "No Fasting Required",
      tat: "Same Day",
      parameters: "Total T3, Total T4, and Thyroid Stimulating Hormone (TSH).",
      details: "Evaluates overall thyroid gland function for fatigue, weight changes, or routine follow-up."
    },
    {
      name: "Complete Blood Count (CBC)",
      price: 250,
      category: "Blood",
      sample: "Whole Blood (EDTA)",
      fasting: "No Fasting Required",
      tat: "Same Day",
      parameters: "Hemoglobin, RBC, WBC, Platelets, Hematocrit, MCV, MCH & Differential.",
      details: "Core blood health check for anemia, infection, immunity, and platelet levels."
    },
    {
      name: "HbA1c (Glycated Hemoglobin)",
      price: 450,
      category: "Diabetes",
      sample: "Whole Blood (EDTA)",
      fasting: "No Fasting Required",
      tat: "Same Day",
      parameters: "HbA1c % & Estimated Average Glucose (eAG).",
      details: "Reflects your average blood sugar control over the past 2–3 months."
    },
    {
      name: "Fasting Blood Sugar",
      price: 80,
      category: "Diabetes",
      sample: "Fluoride Plasma",
      fasting: "8–10 hrs Fasting",
      tat: "Same Day",
      parameters: "Fasting Plasma Glucose (mg/dL).",
      details: "Measures baseline blood glucose after an overnight fast to screen for prediabetes or diabetes."
    },
    {
      name: "Lipid Profile (Heart)",
      price: 450,
      category: "Heart",
      sample: "Blood (Serum)",
      fasting: "8–10 hrs Fasting",
      tat: "Same Day",
      parameters: "Total Cholesterol, HDL, LDL, VLDL, Triglycerides & TC/HDL Ratio.",
      details: "Essential cardiac risk assessment measuring good and bad cholesterol fractions."
    },
    {
      name: "Vitamin D (25-OH)",
      price: 800,
      category: "Vitamins",
      sample: "Blood (Serum)",
      fasting: "No Fasting Required",
      tat: "Within 24 hrs",
      parameters: "25-Hydroxy Vitamin D (Total).",
      details: "Detects Vitamin D deficiency linked to bone aches, low immunity, and muscle fatigue."
    },
    {
      name: "Vitamin B12",
      price: 600,
      category: "Vitamins",
      sample: "Blood (Serum)",
      fasting: "No Fasting Required",
      tat: "Within 24 hrs",
      parameters: "Serum Cyanocobalamin (Vitamin B12).",
      details: "Checks nerve, brain, and red-blood-cell nutrition levels; important for vegetarians and elders."
    },
    {
      name: "Liver Function Test (LFT)",
      price: 500,
      category: "Organs",
      sample: "Blood (Serum)",
      fasting: "No Fasting Required",
      tat: "Same Day",
      parameters: "Bilirubin (Total/Direct/Indirect), SGOT, SGPT, ALP, Total Protein, Albumin.",
      details: "Evaluates liver health, enzyme elevation, jaundice, and protein synthesis."
    },
    {
      name: "Kidney Function Test (KFT)",
      price: 550,
      category: "Organs",
      sample: "Blood (Serum)",
      fasting: "No Fasting Required",
      tat: "Same Day",
      parameters: "Urea, Creatinine, BUN, Uric Acid, Sodium, Potassium & Chloride.",
      details: "Monitors kidney filtration efficiency and mineral electrolyte balance."
    },
    {
      name: "Dengue NS1 Antigen",
      price: 700,
      category: "Blood",
      sample: "Blood (Serum)",
      fasting: "No Fasting Required",
      tat: "Same Day",
      parameters: "Dengue Virus NS1 Antigen (Early Detection).",
      details: "Recommended within days 1–5 of sudden high fever for early dengue confirmation."
    },
    {
      name: "Widal (Typhoid)",
      price: 250,
      category: "Blood",
      sample: "Blood (Serum)",
      fasting: "No Fasting Required",
      tat: "Same Day",
      parameters: "Salmonella Typhi O & H, Paratyphi AH & BH titers.",
      details: "Assists in evaluating prolonged fever suspected of enteric (typhoid) infection."
    },
    {
      name: "Urine Routine & Microscopy",
      price: 120,
      category: "Organs",
      sample: "Clean-Catch Urine",
      fasting: "No Fasting Required",
      tat: "Same Day",
      parameters: "pH, Specific Gravity, Sugar, Protein, Pus Cells, RBCs & Crystals.",
      details: "Screens for urinary tract infections (UTI), kidney irritation, and glycosuria."
    },
    {
      name: "hs-CRP (High Sensitivity CRP)",
      price: 650,
      category: "Heart",
      sample: "Blood (Serum)",
      fasting: "No Fasting Required",
      tat: "Within 24 hrs",
      parameters: "High-Sensitivity C-Reactive Protein.",
      details: "Detects low-grade vascular inflammation used alongside lipid profiles for cardiac risk."
    },
    {
      name: "Homocysteine",
      price: 950,
      category: "Heart",
      sample: "Blood (Serum/Plasma)",
      fasting: "8–10 hrs Fasting",
      tat: "Within 24 hrs",
      parameters: "Total Plasma Homocysteine.",
      details: "Assesses arterial health and B-vitamin-related cardiovascular risk factors."
    },
    {
      name: "Apolipoprotein A1 & B (Apo A1/B)",
      price: 1100,
      category: "Heart",
      sample: "Blood (Serum)",
      fasting: "8–10 hrs Fasting",
      tat: "Within 24 hrs",
      parameters: "Apo A1, Apo B & Apo B/A1 Ratio.",
      details: "Advanced lipoprotein particle measurement for precise coronary risk profiling."
    },
    {
      name: "Lipoprotein (a) [Lp(a)]",
      price: 850,
      category: "Heart",
      sample: "Blood (Serum)",
      fasting: "No Fasting Required",
      tat: "Within 24 hrs",
      parameters: "Serum Lipoprotein (a).",
      details: "Evaluates inherited lipid particle risk especially important with family history of heart issues."
    },
    {
      name: "CPK-MB Cardiac Marker",
      price: 750,
      category: "Heart",
      sample: "Blood (Serum)",
      fasting: "No Fasting Required",
      tat: "Same Day",
      parameters: "Creatine Phosphokinase MB Isoenzyme.",
      details: "Measures heart-muscle enzyme activity when evaluating chest discomfort or muscle strain."
    },
    {
      name: "ESR (Erythrocyte Sedimentation Rate)",
      price: 100,
      category: "Blood",
      sample: "Whole Blood (EDTA)",
      fasting: "No Fasting Required",
      tat: "Same Day",
      parameters: "1-Hour Sedimentation Rate (mm/hr).",
      details: "General inflammation screen often paired with CBC during fever or joint symptoms."
    },
    {
      name: "Malaria Antigen (Pf / Pv)",
      price: 350,
      category: "Blood",
      sample: "Whole Blood (EDTA)",
      fasting: "No Fasting Required",
      tat: "Same Day",
      parameters: "Plasmodium falciparum & Plasmodium vivax Antigen.",
      details: "Rapid screening for malarial parasites during chills and intermittent fever."
    },
    {
      name: "Iron Studies (Iron, TIBC, Ferritin)",
      price: 950,
      category: "Blood",
      sample: "Blood (Serum)",
      fasting: "8–10 hrs Fasting",
      tat: "Within 24 hrs",
      parameters: "Serum Iron, TIBC, Transferrin Saturation & Ferritin.",
      details: "Identifies iron-deficiency anemia and checks stored iron reserves accurately."
    },
    {
      name: "Post-Prandial Blood Sugar (PPBS)",
      price: 80,
      category: "Diabetes",
      sample: "Fluoride Plasma",
      fasting: "2 hrs After Meal",
      tat: "Same Day",
      parameters: "2-Hour Post-Meal Plasma Glucose.",
      details: "Evaluates how effectively your body clears glucose two hours after starting a meal."
    },
    {
      name: "Fasting Insulin",
      price: 650,
      category: "Diabetes",
      sample: "Blood (Serum)",
      fasting: "8–10 hrs Fasting",
      tat: "Within 24 hrs",
      parameters: "Fasting Serum Insulin (uIU/mL).",
      details: "Helps assess insulin resistance alongside fasting glucose (HOMA-IR calculation)."
    },
    {
      name: "Urine Microalbumin",
      price: 500,
      category: "Diabetes",
      sample: "Spot Urine",
      fasting: "No Fasting Required",
      tat: "Same Day",
      parameters: "Microalbumin & Albumin-to-Creatinine Ratio (ACR).",
      details: "Early preventive screen to protect kidney health in diabetic and hypertensive patients."
    },
    {
      name: "Free Thyroid Profile (FT3, FT4, TSH)",
      price: 650,
      category: "Hormones",
      sample: "Blood (Serum)",
      fasting: "No Fasting Required",
      tat: "Same Day",
      parameters: "Free T3, Free T4 & Ultrasensitive TSH.",
      details: "Measures active unbound thyroid hormones; ideal during pregnancy or medication review."
    },
    {
      name: "TSH (Ultrasensitive)",
      price: 220,
      category: "Hormones",
      sample: "Blood (Serum)",
      fasting: "No Fasting Required",
      tat: "Same Day",
      parameters: "Thyroid Stimulating Hormone (3rd Gen).",
      details: "Focused single-marker thyroid screening and routine hormone dose follow-up."
    },
    {
      name: "Prolactin",
      price: 480,
      category: "Hormones",
      sample: "Blood (Serum)",
      fasting: "Morning Resting Sample",
      tat: "Within 24 hrs",
      parameters: "Serum Prolactin.",
      details: "Assesses pituitary hormone balance in irregular cycles, PCOS workups, or headaches."
    },
    {
      name: "Cortisol (Morning 8 AM)",
      price: 600,
      category: "Hormones",
      sample: "Blood (Serum)",
      fasting: "Morning 7–9 AM",
      tat: "Within 24 hrs",
      parameters: "Morning Serum Cortisol.",
      details: "Evaluates adrenal gland hormone response when collected early in the morning."
    },
    {
      name: "Serum Uric Acid",
      price: 180,
      category: "Organs",
      sample: "Blood (Serum)",
      fasting: "No Fasting Required",
      tat: "Same Day",
      parameters: "Serum Uric Acid (mg/dL).",
      details: "Screens for elevated uric acid associated with gout, joint stiffness, or kidney stones."
    },
    {
      name: "Serum Electrolytes (Na, K, Cl)",
      price: 350,
      category: "Organs",
      sample: "Blood (Serum)",
      fasting: "No Fasting Required",
      tat: "Same Day",
      parameters: "Sodium, Potassium & Chloride.",
      details: "Checks hydration, kidney balance, and blood pressure medication effects."
    },
    {
      name: "Amylase & Lipase (Pancreas)",
      price: 850,
      category: "Organs",
      sample: "Blood (Serum)",
      fasting: "No Fasting Required",
      tat: "Same Day",
      parameters: "Serum Amylase & Serum Lipase.",
      details: "Evaluates pancreatic digestive enzymes during persistent upper abdominal discomfort."
    },
    {
      name: "Vitamin D & B12 Combo",
      price: 899,
      category: "Vitamins",
      sample: "Blood (Serum)",
      fasting: "No Fasting Required",
      tat: "Within 24 hrs",
      parameters: "Vitamin D (25-OH) & Vitamin B12.",
      details: "Value wellness bundle addressing common energy, bone, and nerve deficiencies."
    },
    {
      name: "Serum Calcium",
      price: 180,
      category: "Vitamins",
      sample: "Blood (Serum)",
      fasting: "No Fasting Required",
      tat: "Same Day",
      parameters: "Total Serum Calcium.",
      details: "Checks bone mineral balance alongside Vitamin D and parathyroid evaluation."
    },
    {
      name: "Folate (Folic Acid / Vitamin B9)",
      price: 750,
      category: "Vitamins",
      sample: "Blood (Serum)",
      fasting: "8–10 hrs Fasting",
      tat: "Within 24 hrs",
      parameters: "Serum Folate (Vitamin B9).",
      details: "Evaluates nutritional anemia and red-cell formation alongside Vitamin B12."
    }
  ];

  global.ADINIKA_ORGANS = organs;
  global.ADINIKA_TESTS = tests;
  global.T = tests.map(function (t) {
    return [t.name, t.price, t.category];
  });
})(window);
