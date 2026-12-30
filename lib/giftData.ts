// ============================================================
// 🎁 GIFT DATA — EDIT HERE to add or change customer content
// ============================================================
// ============================================================

export interface GiftData {
  recipientName?: string; // Name of the person receiving the gift
  senderName?: string;    // Signature at the bottom of the letter (e.g., "your love ✨")
  envelopeImage: string;  // Path inside /public — the envelope image
  birthdayImage: string;  // Path inside /public — the main gift card image
  message: string;        // The New Year message (supports \n for line breaks)
  musicUrl?: string;      // Optional: URL to a background music mp3
  accentColor?: string;   // Optional: custom accent color (default: #fbbf24)
}

// ============================================================
// NEW YEAR GIFT DATA
// ============================================================
const defaultGift: GiftData = {
  recipientName: "Malokaa",
  senderName: "Your love",                                // التوقيع في آخر الرسالة (اختياري)
  envelopeImage: "/images/envelope-aya.png",          // صورة الظرف
  birthdayImage: "/images/birthday-aya.png",          // صورة الهدية النهائية
  accentColor: "#fbbf24",                             // اللون الذهبي الدافئ المتوافق مع ثيم رأس السنة
  musicUrl: "",                                       // رابط الموسيقى هنا
  message: `As this year comes to an end, I keep thinking about how lucky I am to have spent 2026 loving you. You've brought so much warmth, peace, and happiness into my life, and even the ordinary days felt special because of you. Whatever 2027 brings, I want to go through all of it with you—supporting you, laughing with you, and loving you harder than ever. Thank you for being you. I love you, always`,
};

export { defaultGift };
export default defaultGift;