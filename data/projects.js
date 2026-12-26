export const projects = [
  {
    id: "fleet",
    title: "Vehicle Reminder ERP",
    category: "Enterprise Software | Android & Web",
    description: "Developed an Android application and web platform for Sharma Fabricators and Erectors to manage vehicle details, insurance, fitness certificates, road tax and maintenance records with automated reminders.",
    features: [
      "Automatic document renewal reminders",
      "Vehicle maintenance scheduling",
      "Document management",
      "User management",
      "Firebase data synchronization",
      "Backup and restore functionality"
    ],
    stack: ["Kotlin", "Android", "Firebase", "Room Database", "WorkManager", "Web"],
    demo: true
  },
  {
    id: "vision",
    title: "AI Vision Device",
    category: "Artificial Intelligence & Embedded Systems",
    description: "Developed a low-cost portable AI-powered device using ESP32-CAM and GPT-4o Vision for object detection and scene understanding.",
    features: [
      "Image capture using ESP32-CAM",
      "Base64 image encoding",
      "Wi-Fi transmission",
      "Cloud-based visual understanding",
      "OLED display output",
      "Buzzer feedback"
    ],
    stack: ["ESP32-CAM", "C++", "OpenAI GPT-4o Vision", "OLED", "Wi-Fi"],
    research: {
      event: "Presented at ICERCS 2025",
      title: "Design and Implementation of a Low-Cost Portable AI Vision Device Using ESP32-CAM and Large-Scale Vision-Language Models"
    }
  },
  {
    id: "attendance",
    title: "Real-Time Face Recognition Attendance System",
    category: "Computer Vision & Automation",
    description: "Developed a webcam-based facial recognition system that automates attendance recording and stores records in MySQL and Excel-compatible CSV files.",
    features: [
      "Real-time face recognition",
      "Automated attendance logging",
      "MySQL database integration",
      "CSV record generation"
    ],
    stack: ["Python", "OpenCV", "face_recognition", "NumPy", "MySQL"]
  }
];
