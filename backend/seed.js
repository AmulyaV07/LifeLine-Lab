const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const User = require('./models/User');
const Test = require('./models/Test');

const testsData = [
  // 🩸 CBC & Blood Tests
  { name: 'Complete Blood Count (CBC)', category: 'cbc', sampleType: 'Blood', reportTime: '24 hours', isPopular: true },
  { name: 'Hemoglobin (Hb)', category: 'cbc', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Total RBC Count', category: 'cbc', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Total WBC Count', category: 'cbc', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Platelet Count', category: 'cbc', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Hematocrit (PCV)', category: 'cbc', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Mean Corpuscular Volume (MCV)', category: 'cbc', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Mean Corpuscular Hemoglobin (MCH)', category: 'cbc', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Mean Corpuscular Hemoglobin Concentration (MCHC)', category: 'cbc', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Red Cell Distribution Width (RDW)', category: 'cbc', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Neutrophils', category: 'cbc', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Lymphocytes', category: 'cbc', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Monocytes', category: 'cbc', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Eosinophils', category: 'cbc', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Basophils', category: 'cbc', sampleType: 'Blood', reportTime: '24 hours' },

  // 🧪 Blood Sugar / Diabetes Tests
  { name: 'Fasting Blood Sugar (FBS)', category: 'diabetes', sampleType: 'Blood', reportTime: '24 hours', fastingRequired: true, isPopular: true },
  { name: 'Random Blood Sugar (RBS)', category: 'diabetes', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Post-Prandial Blood Sugar (PPBS)', category: 'diabetes', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'HbA1c', category: 'diabetes', sampleType: 'Blood', reportTime: '24 hours', isPopular: true },
  { name: 'Oral Glucose Tolerance Test (OGTT)', category: 'diabetes', sampleType: 'Blood', reportTime: '24 hours', fastingRequired: true },

  // ❤️ Lipid Profile (Cholesterol Tests)
  { name: 'Total Cholesterol', category: 'lipid', sampleType: 'Blood', reportTime: '24 hours', fastingRequired: true },
  { name: 'LDL Cholesterol', category: 'lipid', sampleType: 'Blood', reportTime: '24 hours', fastingRequired: true },
  { name: 'HDL Cholesterol', category: 'lipid', sampleType: 'Blood', reportTime: '24 hours', fastingRequired: true },
  { name: 'VLDL', category: 'lipid', sampleType: 'Blood', reportTime: '24 hours', fastingRequired: true },
  { name: 'Triglycerides', category: 'lipid', sampleType: 'Blood', reportTime: '24 hours', fastingRequired: true },
  { name: 'Cholesterol/HDL Ratio', category: 'lipid', sampleType: 'Blood', reportTime: '24 hours', fastingRequired: true },

  // 🧠 Liver Function Tests (LFT)
  { name: 'SGOT (AST)', category: 'liver', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'SGPT (ALT)', category: 'liver', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Alkaline Phosphatase (ALP)', category: 'liver', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Total Bilirubin', category: 'liver', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Direct Bilirubin', category: 'liver', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Indirect Bilirubin', category: 'liver', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Total Protein', category: 'liver', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Albumin', category: 'liver', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Globulin', category: 'liver', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'A/G Ratio', category: 'liver', sampleType: 'Blood', reportTime: '24 hours' },

  // 🧠 Kidney Function Tests (KFT)
  { name: 'Serum Creatinine', category: 'kidney', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Blood Urea', category: 'kidney', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'BUN (Blood Urea Nitrogen)', category: 'kidney', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Uric Acid', category: 'kidney', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'eGFR', category: 'kidney', sampleType: 'Blood', reportTime: '24 hours' },

  // ⚡ Electrolytes
  { name: 'Sodium (Na⁺)', category: 'electrolytes', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Potassium (K⁺)', category: 'electrolytes', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Chloride (Cl⁻)', category: 'electrolytes', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Calcium', category: 'electrolytes', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Phosphorus', category: 'electrolytes', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Magnesium', category: 'electrolytes', sampleType: 'Blood', reportTime: '24 hours' },

  // 🦠 Infection & Inflammation Tests
  { name: 'ESR', category: 'infection', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'CRP', category: 'infection', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Procalcitonin', category: 'infection', sampleType: 'Blood', reportTime: '24-48 hours' },
  { name: 'Blood Culture', category: 'infection', sampleType: 'Blood', reportTime: '48-72 hours' },
  { name: 'Widal Test', category: 'infection', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Dengue NS1 Antigen', category: 'infection', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Dengue IgM', category: 'infection', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Dengue IgG', category: 'infection', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Malaria Parasite (MP)', category: 'infection', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Typhoid IgM', category: 'infection', sampleType: 'Blood', reportTime: '24 hours' },

  // 🛡️ Immunity / Autoimmune Tests
  { name: 'ANA', category: 'immunity', sampleType: 'Blood', reportTime: '24-48 hours' },
  { name: 'Rheumatoid Factor (RF)', category: 'immunity', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Anti-CCP', category: 'immunity', sampleType: 'Blood', reportTime: '24-48 hours' },
  { name: 'Complement C3', category: 'immunity', sampleType: 'Blood', reportTime: '24-48 hours' },
  { name: 'Complement C4', category: 'immunity', sampleType: 'Blood', reportTime: '24-48 hours' },

  // 🩺 Hormone Tests
  { name: 'TSH', category: 'hormones', sampleType: 'Blood', reportTime: '24 hours', isPopular: true },
  { name: 'T3', category: 'hormones', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'T4', category: 'hormones', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Free T3', category: 'hormones', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Free T4', category: 'hormones', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Insulin', category: 'hormones', sampleType: 'Blood', reportTime: '24-48 hours', fastingRequired: true },
  { name: 'Cortisol', category: 'hormones', sampleType: 'Blood', reportTime: '24-48 hours' },
  { name: 'Testosterone', category: 'hormones', sampleType: 'Blood', reportTime: '24-48 hours' },
  { name: 'Estrogen', category: 'hormones', sampleType: 'Blood', reportTime: '24-48 hours' },
  { name: 'Progesterone', category: 'hormones', sampleType: 'Blood', reportTime: '24-48 hours' },
  { name: 'Prolactin', category: 'hormones', sampleType: 'Blood', reportTime: '24-48 hours' },

  // 🧬 Vitamin & Mineral Tests
  { name: 'Vitamin D (25-OH)', category: 'vitamins', sampleType: 'Blood', reportTime: '24-48 hours', isPopular: true },
  { name: 'Vitamin B12', category: 'vitamins', sampleType: 'Blood', reportTime: '24-48 hours', isPopular: true },
  { name: 'Iron', category: 'vitamins', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Ferritin', category: 'vitamins', sampleType: 'Blood', reportTime: '24-48 hours' },
  { name: 'TIBC', category: 'vitamins', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Transferrin Saturation', category: 'vitamins', sampleType: 'Blood', reportTime: '24 hours' },

  // 🫀 Heart-Related Tests
  { name: 'Troponin I', category: 'cardiac', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Troponin T', category: 'cardiac', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'CK-MB', category: 'cardiac', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Total CPK', category: 'cardiac', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'BNP', category: 'cardiac', sampleType: 'Blood', reportTime: '24-48 hours' },

  // 🧾 Coagulation / Blood Clotting Tests
  { name: 'PT (Prothrombin Time)', category: 'coagulation', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'INR', category: 'coagulation', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'aPTT', category: 'coagulation', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'D-Dimer', category: 'coagulation', sampleType: 'Blood', reportTime: '24 hours' },

  // 🧫 Cancer / Tumor Markers
  { name: 'PSA', category: 'cancer', sampleType: 'Blood', reportTime: '24-48 hours' },
  { name: 'CA-125', category: 'cancer', sampleType: 'Blood', reportTime: '24-48 hours' },
  { name: 'CA-19-9', category: 'cancer', sampleType: 'Blood', reportTime: '24-48 hours' },
  { name: 'AFP', category: 'cancer', sampleType: 'Blood', reportTime: '24-48 hours' },
  { name: 'CEA', category: 'cancer', sampleType: 'Blood', reportTime: '24-48 hours' },

  // 🧪 Special / Miscellaneous
  { name: 'Blood Group & Rh Typing', category: 'special', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Peripheral Blood Smear', category: 'special', sampleType: 'Blood', reportTime: '24-48 hours' },
  { name: 'LDH', category: 'special', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Amylase', category: 'special', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Lipase', category: 'special', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Serum Lactate', category: 'special', sampleType: 'Blood', reportTime: '24 hours' },
  { name: 'Homocysteine', category: 'special', sampleType: 'Blood', reportTime: '24-48 hours' },
  { name: 'G6PD Test', category: 'special', sampleType: 'Blood', reportTime: '24-48 hours' },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Drop collections to remove old indexes
    try {
      await mongoose.connection.collection('tests').drop();
      console.log('Dropped tests collection');
    } catch (e) {
      console.log('Tests collection did not exist');
    }

    // Clear existing data
    await User.deleteMany({});
    console.log('Cleared existing data');

    // Create admin user (no password needed - OTP login)
    await User.create({
      name: 'Admin',
      email: 'hargunmadan9034@gmail.com',
      role: 'admin',
      phone: '8685075755',
      isEmailVerified: true
    });
    console.log('✅ Admin user created: hargunmadan9034@gmail.com');

    // Insert tests
    await Test.insertMany(testsData);
    console.log(`✅ ${testsData.length} tests inserted`);

    console.log('\n🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
