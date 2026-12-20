/* ==========================================================================
   Adinika Healthcare Diagnostic — Individual Test Clinical Metadata Resolver
   Provides specimen, fasting, turnaround time, collection mode, overview,
   parameters, and preparation details for every test in ADK_ORGANS / ADK_OTHER.
   ========================================================================== */
(function (global) {
  "use strict";

  var PACKAGE_CATALOG = {
    "full body checkup": {
      name: "Full Body Checkup",
      price: 3500,
      organId: "blood",
      organLabel: "Blood",
      groupTitle: "Curated Health Package · 70+ Parameters"
    },
    "diabetes care": {
      name: "Diabetes Care",
      price: 999,
      organId: "diabetes",
      organLabel: "Diabetes",
      groupTitle: "Curated Health Package · Glucose Control"
    },
    "diabetes care profile": {
      name: "Diabetes Care",
      price: 999,
      organId: "diabetes",
      organLabel: "Diabetes",
      groupTitle: "Curated Health Package · Glucose Control"
    },
    "vitamin profile": {
      name: "Vitamin Profile",
      price: 1999,
      organId: "vitamins",
      organLabel: "Vitamins",
      groupTitle: "Curated Health Package · Vitamin D & B12"
    },
    "vitamin d & b12 profile": {
      name: "Vitamin Profile",
      price: 1999,
      organId: "vitamins",
      organLabel: "Vitamins",
      groupTitle: "Curated Health Package · Vitamin D & B12"
    },
    "thyroid profile": {
      name: "Thyroid Profile",
      price: 399,
      organId: "hormones",
      organLabel: "Hormones & Thyroid",
      groupTitle: "Curated Thyroid Panel · T3, T4, TSH"
    }
  };

  var EXACT_DETAILS = {
    "Full Body Checkup": {
      specimen: "Blood & Midstream Urine",
      fasting: "8–10 hrs Overnight Fasting",
      reportTime: "Same Day (8–12 hrs)",
      homeCollection: true,
      aka: "Comprehensive Preventive Health Checkup (MRP ₹5,550 · Save 37%)",
      summary: "70+ parameter full-body preventive panel checking blood sugar, heart lipids, liver, kidney, thyroid, and CBC.",
      overview: "Designed for annual preventive health checkups, senior care, and complete baseline wellness screening. Combines core metabolic, organ function, haematology, and urinary panels into one streamlined morning visit.",
      parameters: [
        "Complete Blood Count (CBC) & ESR",
        "Thyroid Profile (Total T3, Total T4, TSH)",
        "Lipid Profile (Total Cholesterol, HDL, LDL, VLDL, Triglycerides)",
        "Liver Function Test (Bilirubin, SGOT, SGPT, ALP, Total Protein, Albumin)",
        "Kidney Function Test (Serum Creatinine, Urea, BUN, Uric Acid, Electrolytes)",
        "Fasting Blood Sugar & Urine Routine Examination"
      ],
      preparation: [
        "Fast for 8 to 10 hours overnight prior to morning sample collection (plain drinking water is permitted).",
        "Avoid alcohol and heavy fried meals for 24 hours before testing.",
        "Collect a clean midstream first-morning urine sample in the sterile container provided by Adinika."
      ]
    },
    "Diabetes Care": {
      specimen: "Fluoride/EDTA Blood & Urine",
      fasting: "8–10 hrs Overnight Fasting",
      reportTime: "Same Day to 24 hrs",
      homeCollection: true,
      aka: "Diabetes Care Profile (MRP ₹1,450 · Save 31%)",
      summary: "Comprehensive sugar control package pairing 3-month HbA1c, Fasting Blood Glucose, and Urine Sugar screening.",
      overview: "Ideal for monitoring diabetes management, prediabetes risk, and medication effectiveness. Evaluates both today's fasting plasma sugar and your 2–3 month average HbA1c alongside urine glucose checks.",
      parameters: [
        "HbA1c (Glycated Haemoglobin by HPLC) & Estimated Average Glucose",
        "Fasting Blood Glucose (FBS)",
        "Urine Sugar & Routine Micro-Examination"
      ],
      preparation: [
        "Fast for 8 to 10 hours overnight before blood draw (plain water is allowed; skip morning tea/coffee).",
        "Provide a clean morning urine sample during home or lab visit.",
        "Check with your physician regarding timing of morning diabetes tablets or insulin."
      ]
    },
    "Vitamin Profile": {
      specimen: "Serum (Blood)",
      fasting: "No Fasting Required",
      reportTime: "12–24 Hours",
      homeCollection: true,
      aka: "Vitamin D & B12 Profile (MRP ₹2,850 · Save 30%)",
      summary: "Targeted bone, energy, nerve, and immunity screening combining Vitamin D (25-OH) and Vitamin B12.",
      overview: "Vitamin D and Vitamin B12 deficiencies are among the most common reversible causes of persistent fatigue, body ache, joint stiffness, tingling in hands/feet, and hair fall. This profile tests both essential micronutrients in a single blood draw.",
      parameters: [
        "Vitamin D Total (25-Hydroxy Vitamin D)",
        "Vitamin B12 (Cyanocobalamin)"
      ],
      preparation: [
        "No fasting is required; can be booked for morning or daytime collection.",
        "Inform our phlebotomist if you recently took high-dose Vitamin D capsules or B12 injections."
      ]
    },
    "CBC - Complete Blood Count": {
      specimen: "EDTA Whole Blood",
      fasting: "No Fasting Required",
      reportTime: "Same Day (4–6 hrs)",
      homeCollection: true,
      aka: "Complete Haemogram, Blood Count, CBP",
      summary: "Evaluates red blood cells, white blood cells, haemoglobin, and platelets to screen for anaemia, infections, and overall blood health.",
      overview: "A Complete Blood Count (CBC) is one of the most commonly ordered baseline blood tests. It measures the concentration and cellular characteristics of oxygen-carrying red blood cells, infection-fighting white blood cells, and clotting platelets, helping doctors investigate fatigue, fever, weakness, bruising, or routine preventive wellness.",
      parameters: [
        "Haemoglobin (Hb) & Hematocrit (PCV)",
        "RBC Count & Red Cell Indices (MCV, MCH, MCHC, RDW)",
        "Total WBC (Leukocyte) Count & Differential (Neutrophils, Lymphocytes, Monocytes, Eosinophils, Basophils)",
        "Platelet Count"
      ],
      preparation: [
        "No fasting is required; you may eat and drink water normally before collection.",
        "Avoid strenuous exercise immediately before sample draw.",
        "Inform the phlebotomist if you take blood thinners or have had a recent blood transfusion."
      ]
    },
    "Lipid Profile": {
      specimen: "Serum (Blood)",
      fasting: "8–10 hrs Overnight Fasting",
      reportTime: "Same Day (6–8 hrs)",
      homeCollection: true,
      aka: "Cholesterol Profile, Coronary Risk Panel",
      summary: "Measures good and bad cholesterol fractions alongside triglycerides to assess cardiovascular risk and guide heart-healthy care.",
      overview: "The Lipid Profile quantifies blood fats that affect artery and heart health. Clinicians use it to screen for dyslipidaemia, evaluate long-term cardiovascular risk, and monitor dietary changes or cholesterol-lowering therapy.",
      parameters: [
        "Total Cholesterol",
        "HDL (High-Density Lipoprotein) Cholesterol",
        "LDL (Low-Density Lipoprotein) Cholesterol",
        "VLDL Cholesterol & Non-HDL Cholesterol",
        "Serum Triglycerides",
        "TC / HDL & LDL / HDL Risk Ratios"
      ],
      preparation: [
        "Fast for 8 to 10 hours overnight before sample collection (plain water is allowed).",
        "Avoid heavy, oily, or fried meals and alcohol for 24 hours prior to testing.",
        "Continue routine prescribed medications unless your doctor advises otherwise."
      ]
    },
    "Lipid Profile (Extended)": {
      specimen: "Serum (Blood)",
      fasting: "8–10 hrs Overnight Fasting",
      reportTime: "12–24 Hours",
      homeCollection: true,
      aka: "Advanced Cardiac Lipid Panel",
      summary: "Expanded cholesterol assessment including standard lipid fractions and advanced atherogenic markers.",
      overview: "An extended lipid evaluation designed for deeper cardiovascular risk stratification beyond standard cholesterol numbers, especially helpful for individuals with family history of heart disease, diabetes, or metabolic risk.",
      preparation: [
        "Fast for 8 to 10 hours overnight (only plain water permitted).",
        "Avoid alcohol and high-fat foods for 24 hours prior to collection.",
        "Early-morning home collection slots (from 7:00 AM) are ideal."
      ]
    },
    "Total Cholesterol": {
      specimen: "Serum (Blood)",
      fasting: "8–10 hrs Overnight Fasting",
      reportTime: "Same Day (4–6 hrs)",
      homeCollection: true,
      aka: "Serum Cholesterol",
      summary: "Measures total circulating cholesterol in blood for quick cardiac & metabolic screening.",
      overview: "Total Cholesterol reflects the combined amount of HDL, LDL, and VLDL cholesterol in your bloodstream. It is typically paired with a full Lipid Profile or ordered as a quick follow-up check.",
      preparation: [
        "8–10 hours overnight fasting is preferred for baseline accuracy; water is allowed.",
        "Avoid alcohol and rich fatty meals the night before the test."
      ]
    },
    "HDL (High-Density Lipoprotein) Cholesterol": {
      specimen: "Serum (Blood)",
      fasting: "8–10 hrs Overnight Fasting",
      reportTime: "Same Day (4–6 hrs)",
      homeCollection: true,
      aka: "Good Cholesterol, HDL-C",
      summary: "Measures protective HDL cholesterol that helps clear excess lipids from blood vessels.",
      overview: "HDL particles transport excess cholesterol from tissues back to the liver. Doctors evaluate HDL alongside Total Cholesterol and LDL to determine overall cardiovascular balance.",
      preparation: [
        "8–10 hours overnight fasting recommended (plain water allowed).",
        "Avoid alcohol for 24 hours before testing."
      ]
    },
    "LDL Cholesterol - Direct": {
      specimen: "Serum (Blood)",
      fasting: "8–10 hrs Overnight Fasting",
      reportTime: "Same Day (6–8 hrs)",
      homeCollection: true,
      aka: "Bad Cholesterol, Direct LDL-C",
      summary: "Directly measures Low-Density Lipoprotein cholesterol, a primary driver of arterial plaque buildup.",
      overview: "Unlike calculated LDL, Direct LDL remains reliable even when triglycerides are moderately elevated, making it useful for monitoring lipid-lowering treatment.",
      preparation: [
        "8–10 hours overnight fasting is recommended (water is allowed).",
        "Continue routine medicines unless instructed otherwise by your doctor."
      ]
    },
    "Serum Triglycerides Level": {
      specimen: "Serum (Blood)",
      fasting: "8–10 hrs Overnight Fasting",
      reportTime: "Same Day (4–6 hrs)",
      homeCollection: true,
      aka: "TG, Triglycerides",
      summary: "Measures blood triglyceride fats that rise after meals and reflect metabolic and cardiovascular risk.",
      overview: "Triglycerides are stored energy fats sensitive to recent carbohydrate, sugar, and alcohol intake. Elevated levels are evaluated in metabolic syndrome, diabetes, pancreatitis, and heart risk screening.",
      preparation: [
        "Strict 8–10 hours overnight fasting is required for accurate results (only plain water allowed).",
        "Avoid alcohol for at least 24 hours before sample collection."
      ]
    },
    "ECG - Electrocardiogram": {
      specimen: "12-Lead Cardiac Tracing",
      fasting: "No Fasting Required",
      reportTime: "Same Day (1–2 hrs)",
      homeCollection: true,
      aka: "Resting ECG, EKG",
      summary: "Records electrical activity of the heart to detect rhythm disturbances, strain, or ischemic changes.",
      overview: "A quick, painless, non-invasive 12-lead ECG records heart rate and electrical conduction across cardiac chambers. Used before surgery, during chest discomfort evaluations, and in routine cardiac checkups.",
      preparation: [
        "No fasting required; wear a comfortable two-piece outfit for easy chest lead placement.",
        "Avoid applying heavy body lotion or oil on the chest before the test.",
        "Available both at the diagnostic centre and via home-visit ECG technician."
      ]
    },
    "2D Echo": {
      specimen: "Cardiac Ultrasound Imaging",
      fasting: "No Fasting Required",
      reportTime: "Same Day",
      homeCollection: false,
      aka: "2D Echocardiography with Colour Doppler",
      summary: "Ultrasound imaging of heart chambers, valves, and pumping function (ejection fraction).",
      overview: "2D Echocardiography uses sound waves to visualize beating heart valves, wall motion, and blood flow in real time without radiation exposure. Doctors order it for murmurs, breathlessness, hypertension follow-up, or pre-operative fitness.",
      preparation: [
        "No fasting is required; take regular heart or blood pressure medicines as prescribed.",
        "Carry any previous ECG, Echo reports, or clinical notes to the centre.",
        "Performed in-centre by appointment."
      ]
    },
    "Blood Glucose (Fasting)": {
      specimen: "Fluoride Plasma (Blood)",
      fasting: "8–10 hrs Overnight Fasting",
      reportTime: "Same Day (2–4 hrs)",
      homeCollection: true,
      aka: "FBS, Fasting Blood Sugar",
      summary: "Measures baseline blood sugar after an overnight fast to screen for prediabetes and diabetes.",
      overview: "Fasting Blood Glucose checks circulating plasma glucose when the body is in a post-absorptive state. It is the core screening test for diagnosing impaired fasting glucose, diabetes mellitus, and monitoring morning glycemic control.",
      preparation: [
        "Fast for 8 to 10 hours overnight (do not eat food or drink tea, coffee, milk, or juice).",
        "Plain drinking water is permitted and encouraged.",
        "Morning sample collection between 7:00 AM and 10:00 AM is ideal."
      ]
    },
    "Blood Glucose (Post Prandial)": {
      specimen: "Fluoride Plasma (Blood)",
      fasting: "2 hrs After Meal",
      reportTime: "Same Day (2–4 hrs)",
      homeCollection: true,
      aka: "PPBS, 2-Hour Post-Meal Blood Sugar",
      summary: "Checks how effectively the body clears blood sugar exactly 2 hours after starting a regular meal.",
      overview: "Post-Prandial Blood Glucose evaluates post-meal glucose spikes and insulin response. Clinicians compare it with fasting blood sugar and HbA1c to fine-tune diabetes meals and medications.",
      preparation: [
        "Eat your usual meal (breakfast or lunch) and note the exact time of the first bite.",
        "Blood sample must be drawn strictly 2 hours after starting the meal (avoid snacks in between).",
        "Take morning diabetes medicines as advised by your treating doctor."
      ]
    },
    "Blood Glucose (Random)": {
      specimen: "Fluoride Plasma (Blood)",
      fasting: "No Fasting Required",
      reportTime: "Same Day (2–4 hrs)",
      homeCollection: true,
      aka: "RBS, Random Blood Sugar",
      summary: "Immediate blood sugar measurement taken at any time of day regardless of recent meals.",
      overview: "Random Blood Glucose is helpful when urgent sugar estimation is needed for symptoms such as dizziness, excessive thirst, fatigue, or pre-procedure screening without waiting to fast.",
      preparation: [
        "No fasting or special dietary preparation required.",
        "Mention approximate time of your last meal to the sample collector."
      ]
    },
    "Blood Glucose Fasting & Post Prandial (BSF & PP)": {
      specimen: "Fluoride Plasma (2 Draws)",
      fasting: "8–10 hrs Fast + 2 hrs Post-Meal",
      reportTime: "Same Day (4–6 hrs)",
      homeCollection: true,
      aka: "FBS & PPBS Combo",
      summary: "Paired fasting and 2-hour post-meal blood glucose tests for complete daily sugar assessment.",
      overview: "Measures both baseline overnight blood sugar and how your body handles glucose 2 hours after eating. This paired combination is widely used for diabetes diagnosis and routine treatment monitoring.",
      preparation: [
        "First draw requires 8–10 hours overnight fasting (plain water allowed).",
        "After the fasting draw, eat a normal meal and get the second draw exactly 2 hours from the start of the meal."
      ]
    },
    "HBA1C - Glycated Haemoglobin (HPLC)": {
      specimen: "EDTA Whole Blood",
      fasting: "No Fasting Required",
      reportTime: "Same Day (6–8 hrs)",
      homeCollection: true,
      aka: "Glycosylated Haemoglobin, 3-Month Sugar Average",
      summary: "Reflects average blood glucose control over the past 2–3 months using high-precision HPLC.",
      overview: "HbA1c measures glucose bound to red blood cell haemoglobin, providing a stable 8–12 week average rather than a single-day snapshot. Used for diagnosing diabetes, monitoring therapy targets, and tracking estimated average glucose (eAG).",
      parameters: [
        "HbA1c Percentage (%)",
        "Estimated Average Glucose (eAG)"
      ],
      preparation: [
        "No fasting required; sample can be collected at any time of day.",
        "Inform the lab if you have severe anaemia or a known haemoglobin variant."
      ]
    },
    "Thyroid Profile": {
      specimen: "Serum (Blood)",
      fasting: "No Fasting Required",
      reportTime: "Same Day (6–10 hrs)",
      homeCollection: true,
      aka: "TFT, Thyroid Function Test (T3, T4, TSH)",
      summary: "Evaluates T3, T4, and TSH hormones to detect hypothyroidism, hyperthyroidism, and metabolic balance.",
      overview: "The Thyroid Profile measures Pituitary TSH alongside Total T3 and T4 to assess overall thyroid gland function. Recommended for unexplained fatigue, weight shifts, hair fall, irregular periods, or routine thyroid monitoring.",
      parameters: [
        "Total Triiodothyronine (T3)",
        "Total Thyroxine (T4)",
        "Thyroid Stimulating Hormone (TSH)"
      ],
      preparation: [
        "No fasting required; morning collection is commonly preferred.",
        "If on thyroid medication, take your sample before your morning dose or as instructed by your doctor.",
        "Avoid high-dose biotin supplements for 24–48 hours before testing if advised."
      ]
    },
    "Thyroid Panel - 1 (TFT - T3/T4/TSH)": {
      specimen: "Serum (Blood)",
      fasting: "No Fasting Required",
      reportTime: "Same Day (6–10 hrs)",
      homeCollection: true,
      aka: "Total T3, Total T4 & TSH",
      summary: "Standard three-hormone thyroid panel checking Total T3, Total T4, and TSH.",
      overview: "Screens for underactive (hypothyroid) or overactive (hyperthyroid) gland activity and monitors ongoing levothyroxine or antithyroid treatment.",
      parameters: [
        "Total Triiodothyronine (T3)",
        "Total Thyroxine (T4)",
        "Thyroid Stimulating Hormone (TSH)"
      ],
      preparation: [
        "No fasting is strictly needed.",
        "Maintain consistent morning timing when repeating follow-up thyroid tests."
      ]
    },
    "Thyroid Panel - 2 (Free TFT - FT3/FT4/TSH)": {
      specimen: "Serum (Blood)",
      fasting: "No Fasting Required",
      reportTime: "Same Day (6–12 hrs)",
      homeCollection: true,
      aka: "Free T3, Free T4 & TSH",
      summary: "Measures biologically active unbound FT3 and FT4 along with TSH for higher endocrine precision.",
      overview: "Free thyroid hormone assays are unaffected by binding protein changes during pregnancy, liver conditions, or hormone therapy, offering clearer insight into true thyroid hormone availability.",
      parameters: [
        "Free Triiodothyronine (FT3)",
        "Free Thyroxine (FT4)",
        "Thyroid Stimulating Hormone (TSH)"
      ],
      preparation: [
        "No fasting required; early-morning sampling helps keep follow-ups comparable.",
        "Discuss biotin supplements or thyroid tablet timing with your doctor before sampling."
      ]
    },
    "TSH - Thyroid Stimulating Hormone": {
      specimen: "Serum (Blood)",
      fasting: "No Fasting Required",
      reportTime: "Same Day (4–8 hrs)",
      homeCollection: true,
      aka: "Serum TSH, Ultrasensitive TSH",
      summary: "Primary screening hormone produced by the pituitary gland to regulate thyroid activity.",
      overview: "TSH is the most sensitive single marker for detecting early thyroid imbalance and monitoring stable thyroid replacement therapy.",
      preparation: [
        "No fasting required.",
        "Morning sample collection prior to taking daily thyroid medication is often preferred."
      ]
    },
    "LFT - Liver Function Test": {
      specimen: "Serum (Blood)",
      fasting: "No Fasting (Morning Preferred)",
      reportTime: "Same Day (6–8 hrs)",
      homeCollection: true,
      aka: "Hepatic Panel, Liver Profile",
      summary: "Checks bilirubin, liver enzymes (SGOT, SGPT, ALP), and serum proteins to evaluate liver health.",
      overview: "The Liver Function Test measures enzymes released during liver cell stress, bile duct pigments, and liver-synthesized proteins like albumin. Ordered for jaundice, abdominal discomfort, fatty liver monitoring, alcohol intake assessment, or medication safety.",
      parameters: [
        "Total, Direct & Indirect Bilirubin",
        "SGOT (AST) & SGPT (ALT)",
        "Alkaline Phosphatase (ALP)",
        "Total Protein, Albumin, Globulin & A/G Ratio"
      ],
      preparation: [
        "No strict fasting is required, though a light meal or morning sample avoids lipemic interference.",
        "Avoid alcohol for at least 24–48 hours prior to the test."
      ]
    },
    "LFT with GGT - Liver Function Test with Gamma GT": {
      specimen: "Serum (Blood)",
      fasting: "Morning Sample Preferred",
      reportTime: "Same Day (6–8 hrs)",
      homeCollection: true,
      aka: "Extended Liver Profile with GGT",
      summary: "Complete liver panel combined with GGT to sharpen detection of biliary stress and fatty liver changes.",
      overview: "Adds Gamma-Glutamyl Transferase (GGT) to standard LFT markers, helping clinicians distinguish liver/biliary enzyme elevations from bone-related ALP elevations.",
      preparation: [
        "Avoid alcohol for 24–48 hours before testing.",
        "No strict fasting needed unless combined with Lipid or Fasting Glucose."
      ]
    },
    "RFT - Renal Function Test": {
      specimen: "Serum (Blood)",
      fasting: "No Fasting Required",
      reportTime: "Same Day (6–8 hrs)",
      homeCollection: true,
      aka: "KFT, Kidney Function Test",
      summary: "Evaluates blood urea, creatinine, uric acid, and electrolytes to check kidney filtration and fluid balance.",
      overview: "The Renal Function Test assesses how well your kidneys clear metabolic waste products and balance sodium, potassium, and chloride. Commonly advised for hypertension, diabetes, swelling, urinary complaints, or pre-procedure clearance.",
      parameters: [
        "Serum Creatinine & Blood Urea / BUN",
        "Uric Acid",
        "Serum Electrolytes (Sodium, Potassium, Chloride)"
      ],
      preparation: [
        "No fasting required; stay normally hydrated with plain water.",
        "Inform the lab about recent high-protein supplements or painkiller/diuretic medications."
      ]
    },
    "Serum Creatinine": {
      specimen: "Serum (Blood)",
      fasting: "No Fasting Required",
      reportTime: "Same Day (4–6 hrs)",
      homeCollection: true,
      aka: "Blood Creatinine",
      summary: "Core blood marker used to evaluate kidney filtration efficiency and calculate eGFR.",
      overview: "Creatinine is a muscle breakdown product filtered by the kidneys. Doctors monitor it in kidney screening, diabetes, high blood pressure, and prior to CT/MRI contrast studies.",
      preparation: [
        "No fasting required; drink normal amounts of water.",
        "Avoid intense heavy exercise or creatine supplements just before testing."
      ]
    },
    "Urine Routine Examination": {
      specimen: "Clean-Catch Midstream Urine",
      fasting: "No Fasting Required",
      reportTime: "Same Day (2–4 hrs)",
      homeCollection: true,
      aka: "Urine R/M, Complete Urinalysis",
      summary: "Physical, chemical, and microscopic urine analysis to check for UTIs, sugar, protein, crystals, and kidney health.",
      overview: "Urine Routine Examination inspects colour, pH, specific gravity, glucose, ketones, blood, pus cells, casts, and bacteria. Essential for burning urination, flank pain, pregnancy visits, and diabetes follow-ups.",
      parameters: [
        "Physical Examination (Colour, Clarity, Specific Gravity, pH)",
        "Chemical Strip (Glucose, Protein, Ketones, Bilirubin, Blood)",
        "Microscopy (Pus Cells, RBCs, Epithelial Cells, Casts, Crystals)"
      ],
      preparation: [
        "Collect a clean midstream urine sample in the sterile container provided by Adinika.",
        "First-morning void is ideal; avoid sample contamination and deliver promptly for best microscopy accuracy."
      ]
    },
    "Vitamin D - Total (25-OH-Vit D)": {
      specimen: "Serum (Blood)",
      fasting: "No Fasting Required",
      reportTime: "12–24 Hours",
      homeCollection: true,
      aka: "25-Hydroxy Vitamin D, Vitamin D3",
      summary: "Measures Vitamin D stores vital for calcium absorption, bone strength, muscle function, and immunity.",
      overview: "25-Hydroxy Vitamin D is the primary blood indicator of Vitamin D sufficiency. Widely checked for bone pain, muscle weakness, fatigue, osteoporosis screening, and low sunlight exposure.",
      preparation: [
        "No fasting required.",
        "Mention if you are currently taking high-dose Vitamin D supplements."
      ]
    },
    "Vitamin B12": {
      specimen: "Serum (Blood)",
      fasting: "No Fasting (Morning Preferred)",
      reportTime: "12–24 Hours",
      homeCollection: true,
      aka: "Cyanocobalamin, Cobalamin",
      summary: "Assesses Vitamin B12 levels critical for nerve health, red blood cell production, and energy.",
      overview: "Low Vitamin B12 can cause tingling/numbness in hands or feet, fatigue, memory fog, and megaloblastic anaemia—especially in vegetarian diets or long-term metformin/antacid users.",
      preparation: [
        "No strict fasting needed, though an overnight fast is preferred if combining with folate or iron tests.",
        "Inform the team if you received a B12 injection or multivitamin within the last 48 hours."
      ]
    },
    "Iron Studies": {
      specimen: "Serum (Blood)",
      fasting: "Morning Fasting Preferred",
      reportTime: "12–24 Hours",
      homeCollection: true,
      aka: "Iron Profile, TIBC & Transferrin Saturation",
      summary: "Evaluates Serum Iron, TIBC, and Transferrin Saturation to diagnose iron-deficiency anaemia or overload.",
      overview: "Iron Studies help distinguish true iron deficiency from anaemia of chronic inflammation and track response to oral or IV iron therapy.",
      parameters: [
        "Serum Iron",
        "Total Iron Binding Capacity (TIBC) & UIBC",
        "Transferrin Saturation (%)"
      ],
      preparation: [
        "Morning sample collection after 8–10 hours fasting is preferred because iron levels fluctuate through the day.",
        "Pause oral iron tablets for 24 hours prior if advised by your physician."
      ]
    },
    "Serum Ferritin": {
      specimen: "Serum (Blood)",
      fasting: "No Fasting Required",
      reportTime: "12–24 Hours",
      homeCollection: true,
      aka: "Body Iron Stores",
      summary: "Measures ferritin protein—the body's earliest and most sensitive marker of stored iron.",
      overview: "Serum Ferritin drops before haemoglobin falls in iron deficiency, making it essential in fatigue, hair fall, pregnancy, and anaemia evaluations.",
      preparation: [
        "No fasting required.",
        "Inform your doctor of any acute infection or inflammation, which can temporarily elevate ferritin."
      ]
    },
    "ESR - Erythrocyte Sedimentation Rate": {
      specimen: "Whole Blood (EDTA / Citrate)",
      fasting: "No Fasting Required",
      reportTime: "Same Day (2–4 hrs)",
      homeCollection: true,
      aka: "Sed Rate",
      summary: "Non-specific inflammation marker used alongside CBC and CRP to monitor infection or autoimmune activity.",
      overview: "ESR measures how quickly red blood cells settle in an upright tube over one hour. Doctors track it during fever workups, arthritis follow-ups, and chronic inflammatory conditions.",
      preparation: [
        "No fasting required."
      ]
    },
    "CRP - C Reactive Protein": {
      specimen: "Serum (Blood)",
      fasting: "No Fasting Required",
      reportTime: "Same Day (4–6 hrs)",
      homeCollection: true,
      aka: "Quantitative CRP",
      summary: "Rapidly measures systemic inflammation triggered by bacterial infection, tissue injury, or arthritis.",
      overview: "C-Reactive Protein rises quickly in response to acute inflammation and falls as recovery progresses, making it valuable for fever and infection tracking.",
      preparation: [
        "No fasting required."
      ]
    },
    "HsCRP - HIGH SENSITIVITY C REACTIVE PROTEIN": {
      specimen: "Serum (Blood)",
      fasting: "No Fasting Required",
      reportTime: "Same Day (6–12 hrs)",
      homeCollection: true,
      aka: "Cardiac hs-CRP",
      summary: "High-sensitivity assay detecting subtle vascular inflammation linked to cardiovascular risk.",
      overview: "Unlike standard CRP for acute infection, hs-CRP detects very low-grade inflammation that helps clinicians refine heart and vascular risk assessments.",
      preparation: [
        "No fasting required; best tested when free from any recent cold, fever, or acute infection."
      ]
    },
    "Dengue NS1 Antigen": {
      specimen: "Serum (Blood)",
      fasting: "No Fasting Required",
      reportTime: "Same Day (2–4 hrs)",
      homeCollection: true,
      aka: "Dengue Early Antigen Test",
      summary: "Detects dengue viral NS1 protein during Days 1–5 of fever for early diagnosis.",
      overview: "Recommended within the first few days of high fever, body aches, or retro-orbital headache before antibodies become detectable.",
      preparation: [
        "No fasting required; priority same-day fever reporting available."
      ]
    },
    "Widal Test for Typhoid": {
      specimen: "Serum (Blood)",
      fasting: "No Fasting Required",
      reportTime: "Same Day (4–6 hrs)",
      homeCollection: true,
      aka: "Salmonella Typhi Antibody Test",
      summary: "Screens for antibodies against Salmonella typhi and paratyphi associated with enteric fever.",
      overview: "Evaluates O and H agglutinin titres in persistent fever cases, typically interpreted alongside clinical duration and blood culture or Typhidot results.",
      preparation: [
        "No fasting required."
      ]
    },
    "PTINR - Prothrombin Time": {
      specimen: "Citrated Plasma (Blue Top)",
      fasting: "No Fasting Required",
      reportTime: "Same Day (4–6 hrs)",
      homeCollection: true,
      aka: "PT / INR, Coagulation Check",
      summary: "Measures blood clotting time (PT) and standardized INR for liver function and anticoagulant monitoring.",
      overview: "Essential for patients taking warfarin/acenocoumarol blood thinners, pre-surgical fitness screening, and evaluating liver synthetic capacity.",
      preparation: [
        "No fasting required; share current blood-thinner dosage with our lab team."
      ]
    },
    "D Dimer (Quantitative)": {
      specimen: "Citrated Plasma (Blue Top)",
      fasting: "No Fasting Required",
      reportTime: "Same Day (4–8 hrs)",
      homeCollection: true,
      aka: "Fibrin Degradation Fragment",
      summary: "Quantitative clotting breakdown marker evaluated in suspected DVT, thrombosis, or inflammatory states.",
      overview: "Measures cross-linked fibrin fragments released when blood clots dissolve, helping clinicians rule out or monitor abnormal clot formation.",
      preparation: [
        "No fasting required."
      ]
    },
    "Serum Homocysteine": {
      specimen: "Serum / Fasting Plasma",
      fasting: "8–10 hrs Overnight Fasting",
      reportTime: "12–24 Hours",
      homeCollection: true,
      aka: "Plasma Homocysteine",
      summary: "Measures amino acid homocysteine linked to vascular risk and Vitamin B12 / folate status.",
      overview: "Elevated homocysteine can reflect B12/folate deficiency or increased vascular risk. Often evaluated alongside cardiac panels and recurrent pregnancy loss workups.",
      preparation: [
        "8–10 hours overnight fasting is recommended (water allowed); avoid heavy protein meals prior."
      ]
    },
    "Serum Cortisol (8 Am-Morning)": {
      specimen: "Serum (Blood)",
      fasting: "No Fasting (Draw at 7–9 AM)",
      reportTime: "12–24 Hours",
      homeCollection: true,
      aka: "Morning Adrenal Cortisol",
      summary: "Measures peak morning adrenal steroid hormone at 8:00 AM to evaluate adrenal gland rhythm.",
      overview: "Because cortisol follows a natural diurnal rhythm peaking in the morning, collection must be timed strictly around 8:00 AM for reliable clinical comparison.",
      preparation: [
        "Schedule collection strictly between 7:30 AM and 9:00 AM; stay calm and rested before draw.",
        "Inform the lab if taking oral, inhaled, or topical steroid medicines."
      ]
    },
    "Serum Cortisol (4 PM-Afternoon)": {
      specimen: "Serum (Blood)",
      fasting: "No Fasting (Draw ~4 PM)",
      reportTime: "12–24 Hours",
      homeCollection: true,
      aka: "Evening Cortisol",
      summary: "Checks afternoon cortisol decline to assess normal diurnal adrenal curve.",
      overview: "Paired with an 8 AM sample or ordered separately when doctors investigate Cushing's pattern or adrenal rhythm loss.",
      preparation: [
        "Collect sample around 4:00 PM as instructed by your physician.",
        "Avoid acute stress or strenuous exertion right before collection."
      ]
    },
    "AMH - Anti Mullerian Inhibiting Substance": {
      specimen: "Serum (Blood)",
      fasting: "No Fasting Required",
      reportTime: "12–24 Hours",
      homeCollection: true,
      aka: "Ovarian Reserve Marker",
      summary: "Evaluates ovarian egg reserve independently of menstrual cycle day.",
      overview: "AMH provides clinicians with valuable insight into remaining ovarian reserve for fertility planning, PCOS evaluation, and assisted reproduction guidance.",
      preparation: [
        "No fasting required and can be drawn on any day of the menstrual cycle."
      ]
    },
    "T PSA - Total Prostate Specific Antigen": {
      specimen: "Serum (Blood)",
      fasting: "No Fasting Required",
      reportTime: "Same Day (6–12 hrs)",
      homeCollection: true,
      aka: "Prostate Screening Blood Test",
      summary: "Measures circulating prostate-specific antigen in men for prostate health screening and follow-up.",
      overview: "Used alongside physician evaluation to monitor benign prostatic enlargement, prostatitis, or preventive prostate checkups.",
      preparation: [
        "No fasting required.",
        "Avoid vigorous cycling, ejaculation, or prostate examination for 48 hours before blood draw, as they can temporarily raise PSA."
      ]
    },
    "CA 125 - Cancer Antigen 125": {
      specimen: "Serum (Blood)",
      fasting: "No Fasting Required",
      reportTime: "12–24 Hours",
      homeCollection: true,
      aka: "Ovarian Marker CA-125",
      summary: "Tumour-associated glycoprotein marker used by doctors alongside pelvic imaging and clinical follow-up.",
      overview: "CA-125 is monitored in ovarian evaluation, pelvic masses, endometriosis follow-up, and therapy response assessment. Results are always interpreted with imaging and medical context.",
      preparation: [
        "No fasting required; avoid testing during active menstruation if advised by your gynaecologist."
      ]
    }
  };

  var ORGAN_BASELINES = {
    heart: {
      specimen: "Serum (Blood)",
      fasting: "Check Test Notes (8–10 hrs for Lipids)",
      reportTime: "Same Day (6–12 hrs)",
      homeCollection: true,
      overviewFocus: "cardiac risk, myocardial markers, or lipid metabolism"
    },
    blood: {
      specimen: "Whole Blood / Serum",
      fasting: "No Fasting Required",
      reportTime: "Same Day (6–12 hrs)",
      homeCollection: true,
      overviewFocus: "blood cell counts, haemoglobin, iron status, or clotting pathways"
    },
    diabetes: {
      specimen: "Fluoride Plasma / Serum",
      fasting: "Check Fasting / Meal Timing",
      reportTime: "Same Day (4–8 hrs)",
      homeCollection: true,
      overviewFocus: "blood glucose regulation, insulin dynamics, or metabolic screening"
    },
    hormones: {
      specimen: "Serum (Blood)",
      fasting: "No Fasting (Morning Preferred)",
      reportTime: "12–24 Hours",
      homeCollection: true,
      overviewFocus: "thyroid, pituitary, adrenal, or endocrine hormone balance"
    },
    liverkidney: {
      specimen: "Serum / Urine Sample",
      fasting: "No Strict Fasting Required",
      reportTime: "Same Day (6–12 hrs)",
      homeCollection: true,
      overviewFocus: "liver enzymes, viral hepatitis markers, renal filtration, or electrolytes"
    },
    vitamins: {
      specimen: "Serum (Blood)",
      fasting: "No Fasting Required",
      reportTime: "12–24 Hours",
      homeCollection: true,
      overviewFocus: "essential micronutrients, minerals, and deficiency screening"
    },
    brain: {
      specimen: "Serum (Blood)",
      fasting: "No Fasting Required",
      reportTime: "24–48 Hours",
      homeCollection: true,
      overviewFocus: "specialized neurological and neuromuscular autoimmune antibodies"
    },
    lungs: {
      specimen: "Blood / Sputum / Swab",
      fasting: "No Fasting Required",
      reportTime: "12–24 Hours",
      homeCollection: true,
      overviewFocus: "respiratory infections, tuberculosis screening, and lung diagnostics"
    },
    digestive: {
      specimen: "Serum / Stool Sample",
      fasting: "Minimal Preparation Needed",
      reportTime: "Same Day (6–12 hrs)",
      homeCollection: true,
      overviewFocus: "pancreatic enzymes, gut inflammation, and gastrointestinal markers"
    },
    bone: {
      specimen: "Serum / Digital X-Ray",
      fasting: "No Fasting Required",
      reportTime: "Same Day",
      homeCollection: true,
      overviewFocus: "bone mineral status, calcium metabolism, and joint evaluation"
    },
    reproductive: {
      specimen: "Serum / Special Sample",
      fasting: "No Fasting (Check Cycle Timing)",
      reportTime: "12–24 Hours",
      homeCollection: true,
      overviewFocus: "fertility hormones, antenatal screening, and reproductive health"
    },
    fever: {
      specimen: "Serum / Whole Blood",
      fasting: "No Fasting Required",
      reportTime: "Same Day (4–8 hrs)",
      homeCollection: true,
      overviewFocus: "acute fever causes, vector-borne infections, and viral serology"
    },
    immunity: {
      specimen: "Serum (Blood)",
      fasting: "No Fasting Required",
      reportTime: "12–24 Hours",
      homeCollection: true,
      overviewFocus: "immune antibodies, allergic sensitization, and autoimmune markers"
    },
    other: {
      specimen: "Clinical Laboratory Specimen",
      fasting: "Check Test Notes",
      reportTime: "12–48 Hours",
      homeCollection: true,
      overviewFocus: "specialized pathology, microbiology, oncology, or imaging diagnostics"
    }
  };

  function toTestSlug(name) {
    return String(name || "")
      .trim()
      .toLowerCase()
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function getTestUrl(testName, useHtmlFallback) {
    var slug = toTestSlug(testName);
    if (!slug) return useHtmlFallback ? "test-details.html" : "/test-details";
    return useHtmlFallback ? "test-details.html?test=" + slug : "/test=" + slug;
  }

  function resolveCatalogContext(testName, fallbackOrganId, fallbackOrganLabel, fallbackGroupTitle) {
    var raw = String(testName || "").trim();
    if (/^\/?test=/i.test(raw)) {
      raw = raw.replace(/^\/?test=/i, "");
    }
    var needle = raw.toLowerCase();
    var needleSlug = toTestSlug(raw);

    if (Object.prototype.hasOwnProperty.call(PACKAGE_CATALOG, needle)) {
      var p = PACKAGE_CATALOG[needle];
      return {
        name: p.name,
        price: p.price,
        organId: p.organId,
        organLabel: p.organLabel,
        groupTitle: p.groupTitle
      };
    }
    var pkgKeys = Object.keys(PACKAGE_CATALOG);
    for (var pk = 0; pk < pkgKeys.length; pk += 1) {
      if (toTestSlug(pkgKeys[pk]) === needleSlug) {
        var matchedPkg = PACKAGE_CATALOG[pkgKeys[pk]];
        return {
          name: matchedPkg.name,
          price: matchedPkg.price,
          organId: matchedPkg.organId,
          organLabel: matchedPkg.organLabel,
          groupTitle: matchedPkg.groupTitle
        };
      }
    }

    var organs = Array.isArray(global.ADK_ORGANS) ? global.ADK_ORGANS : [];
    var other = Array.isArray(global.ADK_OTHER) ? global.ADK_OTHER : [];

    for (var i = 0; i < organs.length; i += 1) {
      var o = organs[i];
      var groups = o.groups || [];
      for (var g = 0; g < groups.length; g += 1) {
        var tests = groups[g].tests || [];
        for (var t = 0; t < tests.length; t += 1) {
          if (tests[t][0].toLowerCase() === needle) {
            return {
              name: tests[t][0],
              price: tests[t][1],
              organId: o.id,
              organLabel: o.label,
              groupTitle: groups[g].title
            };
          }
        }
      }
    }

    for (var j = 0; j < other.length; j += 1) {
      if (other[j][0].toLowerCase() === needle) {
        return {
          name: other[j][0],
          price: other[j][1],
          organId: "other",
          organLabel: "Other Tests",
          groupTitle: other[j][2] || "Specialized Tests"
        };
      }
    }

    /* Slug fallback match (e.g. "amh-anti-mullerian-inhibiting-substance") */
    if (needleSlug) {
      var slugFallback = null;
      for (var si = 0; si < organs.length; si += 1) {
        var so = organs[si];
        var sGroups = so.groups || [];
        for (var sg = 0; sg < sGroups.length; sg += 1) {
          var sTests = sGroups[sg].tests || [];
          for (var st = 0; st < sTests.length; st += 1) {
            if (toTestSlug(sTests[st][0]) === needleSlug) {
              var cand = {
                name: sTests[st][0],
                price: sTests[st][1],
                organId: so.id,
                organLabel: so.label,
                groupTitle: sGroups[sg].title
              };
              if (sTests[st][1] != null) return cand;
              if (!slugFallback) slugFallback = cand;
            }
          }
        }
      }
      for (var sj = 0; sj < other.length; sj += 1) {
        if (toTestSlug(other[sj][0]) === needleSlug) {
          var otherCand = {
            name: other[sj][0],
            price: other[sj][1],
            organId: "other",
            organLabel: "Other Tests",
            groupTitle: other[sj][2] || "Specialized Tests"
          };
          if (other[sj][1] != null) return otherCand;
          if (!slugFallback) slugFallback = otherCand;
        }
      }
      if (slugFallback) return slugFallback;
    }

    return {
      name: raw,
      price: null,
      organId: fallbackOrganId || "heart",
      organLabel: fallbackOrganLabel || "Diagnostic Tests",
      groupTitle: fallbackGroupTitle || "Diagnostic Panel"
    };
  }

  function inferDetails(name, organId, groupTitle) {
    var n = name.toLowerCase();
    var base = ORGAN_BASELINES[organId] || ORGAN_BASELINES.other;

    var specimen = base.specimen;
    var fasting = base.fasting;
    var reportTime = base.reportTime;
    var homeCollection = base.homeCollection;
    var prep = [];

    /* --- 1. Procedure & Imaging Tests (Critical accuracy: home vs centre) --- */
    if (/mri|usg|ultrasound|doppler|dexa|\bbmd\b|2d echo|bone marrow|fnac|ugfnac|fluid tapping/i.test(n)) {
      homeCollection = false;
      if (/mri/.test(n)) {
        specimen = "MRI Imaging Scan";
        fasting = "Ask Centre (Contrast Prep)";
        reportTime = "Same Day to 24 hrs";
        prep = [
          "Remove all metallic items, watches, coins, and jewellery prior to entering the MRI suite.",
          "Inform the imaging team about pacemakers, implants, stents, or pregnancy.",
          "Performed at our partner / diagnostic centre by prior slot confirmation."
        ];
      } else if (/usg|ultrasound|doppler/.test(n)) {
        specimen = "Ultrasound Imaging";
        fasting = /abdomen|pelvis|kub/.test(n) ? "6 hrs Fast / Full Bladder (KUB)" : "No Fasting Required";
        reportTime = "Same Day";
        prep = [
          "Abdomen scans commonly require 6 hours fasting; KUB/pelvis scans require drinking water for a comfortably full bladder.",
          "Carry earlier scan films or prescriptions to the diagnostic centre."
        ];
      } else if (/dexa|\bbmd\b/.test(n)) {
        specimen = "DEXA Bone Density Scan";
        fasting = "No Fasting Required";
        reportTime = "Same Day";
        prep = [
          "Avoid calcium supplements on the morning of the scan.",
          "Performed in-centre without anaesthesia or discomfort."
        ];
      } else if (/fnac|bone marrow|tapping/.test(n)) {
        specimen = "Specialist Procedure Specimen";
        fasting = "Check Doctor Advice";
        reportTime = "2–4 Days";
        prep = [
          "Performed at the centre by a qualified specialist with prior scheduling.",
          "Disclose blood-thinning medications and carry relevant imaging/blood reports."
        ];
      } else {
        specimen = "In-Centre Procedure";
        fasting = "No Fasting Required";
        reportTime = "Same Day";
      }
    } else if (/x-ray|xray/i.test(n)) {
      var isPortable = /portable|home visit/i.test(n);
      specimen = isPortable ? "Portable Digital X-Ray" : "Digital X-Ray (Imaging)";
      fasting = "No Fasting Required";
      reportTime = "Same Day (2–4 hrs)";
      homeCollection = isPortable;
      prep = [
        "No fasting required; remove jewellery or metallic buttons near the scanned area.",
        isPortable
          ? "Portable bedside X-Ray home visit can be scheduled across Mira-Bhayandar."
          : "Performed at Adinika Healthcare Diagnostic centre in Bhayandar East.",
        "Inform the technician if there is any possibility of pregnancy."
      ];
    } else if (/mantoux|\bmt\b/.test(n) && organId === "lungs") {
      specimen = "Intradermal Skin Test";
      fasting = "No Fasting Required";
      reportTime = "48–72 Hours (2nd Visit Read)";
      homeCollection = false;
      prep = [
        "Requires an injection placement visit and a follow-up reading after 48–72 hours.",
        "Do not scratch, rub, or apply ointment over the marked forearm site."
      ];
    } else if (/histopath|biopsy|cytology|pap|cell block/.test(n)) {
      specimen = /pap/.test(n) ? "Cervical Smear / LBC Vial" : "Tissue / Cytology Specimen";
      fasting = "No Fasting Required";
      reportTime = "3–5 Days";
      homeCollection = false;
      prep = [
        "Collected by a clinician/gynaecologist or submitted as a properly fixed biopsy container at our lab desk.",
        "Carry clinical history, surgical notes, or imaging findings for accurate pathological correlation."
      ];
    } else if (/blood pressure/i.test(n)) {
      specimen = "Vital Sign Check (Cuff Reading)";
      fasting = "No Fasting Required";
      reportTime = "Immediate";
      homeCollection = true;
      prep = [
        "Rest quietly for 5 minutes before measurement; avoid tea, coffee, or smoking 30 minutes prior."
      ];
    } else if (/calculus.*stone/i.test(n)) {
      specimen = "Passed / Extracted Stone Specimen";
      fasting = "No Fasting Required";
      reportTime = "2–3 Days";
      homeCollection = true;
      prep = [
        "Submit the dry, clean kidney/urinary stone in a sterile dry container without adding liquid or preservative."
      ];
    } else if (/second opinion/i.test(n)) {
      specimen = "Pathology Slides / Blocks";
      fasting = "No Fasting Required";
      reportTime = "2–4 Days";
      homeCollection = false;
      prep = [
        "Submit prepared glass slides/paraffin blocks along with original histopathology and imaging reports."
      ];
    } else if (/csf|ascitic|pleural|pericardial|peritoneal|synovial|body fluid|saag/.test(n)) {
      specimen = "Doctor-Collected Body Fluid";
      fasting = "No Fasting Required";
      reportTime = "Same Day to 24 hrs";
      homeCollection = false;
      prep = [
        "Fluid samples are collected clinically by a doctor/hospital procedure and submitted promptly to the laboratory.",
        "Include fluid site and clinical notes on the request form."
      ];
    } else if (/urine|\buacr\b|\buccr\b|\bupcr\b|\bupt\b/i.test(n)) {
      var is24 = /24\s*hrs|24\s*hr/.test(n);
      specimen = is24 ? "24-Hour Collected Urine" : "Sterile Midstream Urine";
      fasting = "No Fasting Required";
      reportTime = /culture/.test(n) ? "2–3 Days" : "Same Day (4–8 hrs)";
      homeCollection = true;
      prep = is24
        ? [
            "Discard the first morning urine, note the start time, and collect every subsequent void for 24 hours in our special container.",
            "Keep the container cool during collection and deliver promptly after the final morning sample."
          ]
        : [
            "Use a sterile, leak-proof urine container provided by Adinika.",
            "Midstream first-morning urine is preferred; wash hands cleanly before collecting."
          ];
    } else if (/stool|calprotectin|occult|cholerae|rota virus/i.test(n)) {
      specimen = "Sterile Stool Container";
      fasting = "No Fasting Required";
      reportTime = /calprotectin/.test(n) ? "2–3 Days" : "Same Day (4–8 hrs)";
      homeCollection = true;
      prep = [
        "Collect a small fresh stool portion without mixing urine or toilet water.",
        "For Occult Blood, follow any short meat/iron restriction if instructed by your doctor."
      ];
    } else if (/sputum/i.test(n)) {
      specimen = "Early-Morning Sputum";
      fasting = "Morning Sample Before Breakfast";
      reportTime = /culture|mgit/.test(n) ? "2–5 Days" : "Same Day (6–12 hrs)";
      homeCollection = true;
      prep = [
        "Rinse mouth with plain water (no toothpaste/mouthwash) before coughing up deep sputum into the sterile container.",
        "Early-morning sample right after waking yields the best diagnostic sensitivity."
      ];
    } else if (/semen|sperm/i.test(n)) {
      specimen = /culture/.test(n) ? "Sterile Semen Sample" : "Fresh Semen Sample";
      fasting = "2–7 Days Abstinence";
      reportTime = /culture|dfi/.test(n) ? "2–3 Days" : "Same Day (4–6 hrs)";
      homeCollection = false;
      prep = [
        "Observe 2 to 7 days of sexual abstinence prior to collection.",
        "Deliver fresh sample to the lab within 30–45 minutes at body temperature, or use our private lab collection room."
      ];
    } else if (/swab|pus|tip|drain|wound|conjunctival|antimicrobial/i.test(n)) {
      specimen = "Culture Swab / Clinical Fluid";
      fasting = "No Fasting Required";
      reportTime = "2–3 Days";
      homeCollection = !/tip|drain/.test(n);
      prep = [
        "Sample is ideally collected before starting new antibiotic doses whenever clinically safe.",
        "Inform the team about current antibiotics for accurate sensitivity reporting."
      ];
    } else if (/abg|blood gas/i.test(n)) {
      specimen = "Heparinized Blood Sample";
      fasting = "No Fasting Required";
      reportTime = "Same Day (1–2 hrs)";
      homeCollection = !/\babg\b/.test(n);
      prep = [
        "Requires prompt lab processing immediately after collection.",
        "Rest calmly for 10 minutes before sampling."
      ];
    } else {
      /* --- 2. Blood / Serum / Plasma Tests --- */
      var isFastingTest = /fasting|homocysteine|homa|triglyceride|lipid|apolipo|lipoprotein|iron\b|tibc/.test(n);
      var isPP = /post prandial|post meal|post-glucose|\bpp\b|\bgtt\b/.test(n);
      var isCulture = /culture|mgit/.test(n);
      var isGenetics = /karyotyp|fish\b|gene|mutation|polymorphism|arrayfeto|chromosome|tpmt|dpd|ugt1a1|bcr-abl/.test(n);
      var isPCR = /rt-pcr|pcr|dna|rna|viral load|biofire|genexpert|igra|tb gold|allergy.*panel/.test(n);

      specimen = /glucose|sugar|ketone|acetone|gtt/.test(n)
        ? "Fluoride Plasma (Blood)"
        : /cbc|hba1c|esr|haemoglobin|reticulocyte|sickling|electrophoresis|cd4|cd8|g6pd|blood group|thalassaemia|hla/.test(n)
        ? "EDTA Whole Blood"
        : /pt|inr|aptt|d dimer|fibrinogen|lupus|btct/.test(n)
        ? "Citrated Plasma (Blood)"
        : "Serum (Blood)";

      if (isFastingTest) {
        fasting = "8–10 hrs Overnight Fasting";
      } else if (isPP) {
        fasting = "2 hrs Post-Meal / Glucose Load";
      } else if (/cortisol.*8 am/i.test(n)) {
        fasting = "Morning Slot (7:30–9:00 AM)";
      } else if (/cortisol.*4 pm/i.test(n)) {
        fasting = "Afternoon Slot (~4:00 PM)";
      } else if (organId === "reproductive" && /\bfsh\b|\blh\b|\be2\b|estradiol|amh|prolactin/.test(n) && !/amh/.test(n)) {
        fasting = "No Fasting (Check Cycle Day)";
      } else {
        fasting = "No Fasting Required";
      }

      if (isGenetics) {
        reportTime = "5–7 Days";
      } else if (isCulture) {
        reportTime = "3–5 Days";
      } else if (isPCR || /blot|panel|autoimmune|anti-|antibody|antibodies|marker|ihc/.test(n)) {
        reportTime = "24–48 Hours";
      } else if (/vitamin|ferritin|hormone|cortisol|acth|pth|igf|insulin|c- peptide|prolactin|testosterone|amh|dhea|inhibin/.test(n)) {
        reportTime = "12–24 Hours";
      } else {
        reportTime = "Same Day (6–10 hrs)";
      }

      if (isFastingTest) {
        prep = [
          "Fast for 8 to 10 hours overnight prior to blood collection (plain water is permitted).",
          "Avoid alcohol and heavy meals the evening before your test."
        ];
      } else if (isPP) {
        prep = [
          "Follow exact meal or glucose-drink timing (2 hours or scheduled interval) instructed by your doctor.",
          "Take routine medicines only as guided by your clinician."
        ];
      } else {
        prep = [
          "No fasting required; stay hydrated with plain water before your blood draw.",
          "Share current medications or previous lab reports if helpful for physician review."
        ];
      }
    }

    if (!prep.length) {
      prep = ["Follow test-specific instructions from your physician or confirm with our Bhayandar East lab desk."];
    }

    var summary =
      (homeCollection
        ? "Available via doorstep home collection across Mira-Bhayandar or walk-in at Adinika Healthcare Diagnostic."
        : "Performed by appointment at Adinika Healthcare Diagnostic centre in Bhayandar East.") +
      " Focused on " +
      base.overviewFocus +
      ".";

    var overview =
      name +
      " falls under " +
      groupTitle +
      ". Doctors recommend this evaluation to assess " +
      base.overviewFocus +
      ", track response to treatment, and support accurate diagnosis alongside your medical history.";

    return {
      specimen: specimen,
      fasting: fasting,
      reportTime: reportTime,
      homeCollection: homeCollection,
      aka: groupTitle,
      summary: summary,
      overview: overview,
      parameters: null,
      preparation: prep
    };
  }

  function buildFaqs(d) {
    return [
      {
        q: "Is fasting required before " + d.name + "?",
        a: d.fasting + ". " + (d.preparation[0] || "Drink normal plain water unless instructed otherwise by your doctor.")
      },
      {
        q: d.homeCollection
          ? "Can I book home sample collection for this test?"
          : "Where is " + d.name + " performed?",
        a: d.homeCollection
          ? "Yes. Adinika Healthcare Diagnostic provides hygienic home sample collection from 7:00 AM across Bhayandar East, Bhayandar West, Mira Road, and nearby areas."
          : "This investigation requires an in-centre visit at our Bhayandar East diagnostic facility. Call or WhatsApp +91 98709 69797 to confirm slot timing."
      },
      {
        q: "When and how will I receive my report?",
        a: "Expected reporting time is " + d.reportTime + ". Reports are delivered digitally on WhatsApp and PDF so you and your doctor can access them easily."
      },
      {
        q: "Do I need a doctor's prescription?",
        a: "Many routine screening tests can be booked directly, while specialized pathology, procedures, and imaging require a physician's prescription. All reports should be interpreted by a qualified doctor."
      }
    ];
  }

  function getDetails(testName, price, organId, organLabel, groupTitle) {
    var ctx = resolveCatalogContext(testName, organId, organLabel, groupTitle);
    var resolvedPrice = typeof price === "number" ? price : ctx.price;
    var curated = EXACT_DETAILS[ctx.name];
    var data = curated || inferDetails(ctx.name, ctx.organId, ctx.groupTitle);

    var detail = {
      name: ctx.name,
      price: resolvedPrice,
      organId: ctx.organId,
      organLabel: ctx.organLabel,
      groupTitle: ctx.groupTitle,
      specimen: data.specimen,
      fasting: data.fasting,
      reportTime: data.reportTime,
      homeCollection: data.homeCollection !== false,
      collectionMode: data.homeCollection !== false ? "Home Collection & Lab" : "Lab / Centre Visit",
      aka: data.aka || ctx.groupTitle,
      summary: data.summary,
      overview: data.overview,
      parameters: Array.isArray(data.parameters) ? data.parameters.slice() : null,
      preparation: Array.isArray(data.preparation) ? data.preparation.slice() : []
    };

    detail.faqs = buildFaqs(detail);
    return detail;
  }

  global.ADK_TEST_META = {
    toTestSlug: toTestSlug,
    getTestUrl: getTestUrl,
    getDetails: getDetails,
    resolveCatalogContext: resolveCatalogContext
  };
})(window);
