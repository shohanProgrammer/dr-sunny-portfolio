import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Seed Bio
  await prisma.bio.upsert({
    where: { id: "main" },
    update: {},
    create: {
      id: "main",
      name: "Dr. Md. Sanwar Hossain",
      qualifications: "MBBS, FCPS Cardiology (F.P) – Dhaka Medical College Hospital | PGT – Medicine | CCD – BIRDEM | CMU – Ultra",
      specialty: "Cardiology",
      tagline: "Caring for Hearts with Expertise",
      biography: "Dr. Md. Sanwar Hossain is a highly experienced cardiologist with over 15 years of dedicated service in cardiovascular medicine. Having completed his MBBS and pursued his FCPS in Cardiology from the prestigious Dhaka Medical College Hospital, he has treated thousands of patients with heart-related conditions. His expertise spans interventional cardiology, preventive cardiac care, ECG interpretation, echocardiography, and comprehensive heart disease management. Dr. Hossain is known for his compassionate approach, taking time to educate patients about their conditions and ensuring they receive the most effective, evidence-based treatments available. He continues to stay at the forefront of cardiac medicine through ongoing education and professional development.",
      photoUrl: "/uploads/doctor.jpg",
      experience: "15+",
      patients: "10,000+",
      awards: "20+",
      ctaLink: "https://wa.me/8801700000000",
    },
  });

  // Seed Contact Info
  await prisma.contactInfo.upsert({
    where: { id: "main" },
    update: {},
    create: {
      id: "main",
      phone: "+880 1700-000000",
      email: "dr.sanwar.hossain@email.com",
      facebook: "https://facebook.com/drsanwarhossain",
      youtube: "https://youtube.com/@drsanwarhossain",
      whatsapp: "https://wa.me/8801700000000",
      instagram: "https://instagram.com/drsanwarhossain",
    },
  });

  // Seed Chambers
  const chambers = [
    {
      name: "Dhaka Medical College Hospital",
      address: "Secretariat Rd, Dhaka 1000, Bangladesh",
      days: "Sunday, Tuesday, Thursday",
      hours: "10:00 AM - 2:00 PM",
      phone: "+880 1700-000001",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.268879881389!2d90.39632931498196!3d23.726474584589776!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8e901e1a00d%3A0x56f4db57a4060980!2sDhaka%20Medical%20College%20Hospital!5e0!3m2!1sen!2sbd!4v1650000000000",
      order: 1,
    },
    {
      name: "Popular Diagnostic Centre",
      address: "House 16, Road 2, Dhanmondi, Dhaka 1205",
      days: "Monday, Wednesday",
      hours: "5:00 PM - 9:00 PM",
      phone: "+880 1700-000002",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.0!2d90.38!3d23.74!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDQ0JzI0LjAiTiA5MMKwMjInNDguMCJF!5e0!3m2!1sen!2sbd!4v1650000000000",
      order: 2,
    },
    {
      name: "Ibn Sina Specialized Hospital",
      address: "House 48, Road 9/A, Dhanmondi, Dhaka",
      days: "Saturday, Friday",
      hours: "4:00 PM - 8:00 PM",
      phone: "+880 1700-000003",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.0!2d90.37!3d23.75!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDQ1JzAwLjAiTiA5MMKwMjInMTIuMCJF!5e0!3m2!1sen!2sbd!4v1650000000000",
      order: 3,
    },
  ];

  for (const chamber of chambers) {
    await prisma.chamber.create({ data: chamber });
  }

  // Seed Advices
  const advices = [
    {
      title: "Understanding Heart Disease: Prevention and Early Detection",
      excerpt: "Learn about the key risk factors for heart disease and how early detection can save lives.",
      body: `<h2>What is Heart Disease?</h2><p>Heart disease refers to several types of heart conditions. The most common type is coronary artery disease (CAD), which affects blood flow to the heart. Decreased blood flow can cause a heart attack.</p><h2>Risk Factors</h2><p>Several health conditions, lifestyle choices, and age/family history can increase your risk:</p><ul><li><strong>High blood pressure</strong> – The leading risk factor for heart disease</li><li><strong>High cholesterol</strong> – Excess cholesterol can build up in artery walls</li><li><strong>Smoking</strong> – Damages blood vessels and reduces oxygen</li><li><strong>Diabetes</strong> – Increases risk of heart disease significantly</li><li><strong>Obesity</strong> – Linked to higher cholesterol and blood pressure</li></ul><h2>Prevention Tips</h2><p>You can reduce your risk by making these lifestyle changes:</p><ol><li>Eat a heart-healthy diet rich in fruits, vegetables, and whole grains</li><li>Exercise regularly – aim for at least 150 minutes of moderate activity per week</li><li>Maintain a healthy weight</li><li>Quit smoking and limit alcohol consumption</li><li>Manage stress through relaxation techniques</li><li>Get regular health screenings</li></ol><p>Remember, prevention is always better than cure. Schedule regular check-ups with your cardiologist.</p>`,
      coverImage: "",
      published: true,
    },
    {
      title: "The Importance of Regular ECG Testing",
      excerpt: "An ECG is a simple, painless test that checks your heart's electrical activity. Here's why it matters.",
      body: `<h2>What is an ECG?</h2><p>An electrocardiogram (ECG or EKG) records the electrical signals in your heart. It's a common and painless test used to quickly detect heart problems and monitor your heart's health.</p><h2>When Should You Get an ECG?</h2><p>Your doctor may recommend an ECG if you have:</p><ul><li>Chest pain or discomfort</li><li>Shortness of breath</li><li>Dizziness or confusion</li><li>Heart palpitations</li><li>Rapid pulse</li><li>Fatigue or weakness</li></ul><h2>What Can an ECG Detect?</h2><p>An ECG can help detect:</p><ul><li>Irregular heart rhythms (arrhythmias)</li><li>Heart attack (current or previous)</li><li>Inadequate blood and oxygen supply to the heart</li><li>Structural abnormalities</li></ul><p>Regular ECG testing is recommended for individuals over 40 or those with risk factors for heart disease. Consult your cardiologist about how often you should be tested.</p>`,
      coverImage: "",
      published: true,
    },
    {
      title: "Managing Blood Pressure: A Complete Guide",
      excerpt: "High blood pressure is a silent killer. Learn how to monitor and manage it effectively.",
      body: `<h2>Understanding Blood Pressure</h2><p>Blood pressure is the force of blood pushing against artery walls. When this pressure stays high over time, it can damage your heart and lead to health problems.</p><h2>Blood Pressure Categories</h2><ul><li><strong>Normal:</strong> Less than 120/80 mmHg</li><li><strong>Elevated:</strong> 120-129/less than 80 mmHg</li><li><strong>High (Stage 1):</strong> 130-139/80-89 mmHg</li><li><strong>High (Stage 2):</strong> 140+/90+ mmHg</li></ul><h2>How to Lower Your Blood Pressure</h2><ol><li>Reduce sodium intake to less than 2,300mg per day</li><li>Exercise regularly</li><li>Maintain a healthy weight</li><li>Limit alcohol consumption</li><li>Eat a balanced diet rich in potassium</li><li>Take prescribed medications consistently</li></ol><p>Monitor your blood pressure at home regularly and keep a log to share with your doctor during visits.</p>`,
      coverImage: "",
      published: true,
    },
  ];

  for (const advice of advices) {
    await prisma.advice.create({ data: advice });
  }

  // Seed Testimonials
  const testimonials = [
    {
      name: "Rahman Ahmed",
      content: "Dr. Sanwar Hossain is an exceptional cardiologist. His thorough examination and clear explanation of my condition gave me great confidence in my treatment plan. Highly recommended!",
      rating: 5,
    },
    {
      name: "Fatima Begum",
      content: "After years of heart-related anxiety, Dr. Hossain's compassionate care and expertise put my mind at ease. He took the time to answer all my questions and provided excellent care.",
      rating: 5,
    },
    {
      name: "Kamal Uddin",
      content: "I was referred to Dr. Hossain for my cardiac issues. His diagnostic approach was systematic and he explained every step of the treatment. Very professional and caring doctor.",
      rating: 5,
    },
    {
      name: "Nasreen Akter",
      content: "Dr. Hossain saved my father's life. His quick diagnosis and immediate action during my father's cardiac emergency was remarkable. We are forever grateful.",
      rating: 5,
    },
  ];

  for (const testimonial of testimonials) {
    await prisma.testimonial.create({ data: testimonial });
  }

  console.log("✅ Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
