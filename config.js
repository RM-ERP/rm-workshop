// بيانات ربط قاعدة البيانات (Firebase). القيم دي عامة ومش سرية، والحماية من قواعد Firestore.
self.RM_CONFIG = {
  apiKey: "AIzaSyA13uf1h4ceagkiBf7FGsuX2SZf7orhPEs",
  authDomain: "rm-workshop-7eec9.firebaseapp.com",
  projectId: "rm-workshop-7eec9",
  storageBucket: "rm-workshop-7eec9.firebasestorage.app",
  messagingSenderId: "2720322085",
  appId: "1:2720322085:web:9898dd4a54516b10e7a5cc"
};
// المساعد الذكي. الموديلات بالترتيب، ومفتاح الحماية (عام) بيتحط بعد التفعيل من Firebase.
self.RM_MODELS = ["gemini-3.5-flash-lite", "gemini-helium", "gemini-4-hydrogen"];
// موديلات البحث المباشر في جوجل بالترتيب. الأول بيشتغل بحساب فوترة، والتاني ممكن يشتغل مجانًا.
self.RM_WEB = ["gemini-3.5-flash-lite", "gemini-2.5-flash-lite"];
self.RM_APPCHECK = "6Ldpx1EuAAAAAEkB9NOxrhhX2PXd7iIc1k1VvXY2";
