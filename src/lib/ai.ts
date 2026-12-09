export const ai = {
  async generate(prompt: string): Promise<string> {
    // Simulated AI response for the prototype in Persian
    await new Promise(r => setTimeout(r, 1200));
    return JSON.stringify({
      title: "چطور روتین دانشجویی کافه رو بدون دردسر وایرال کنیم؟",
      hook: "فکر کردی برای ریلز میلیونی باید دوربین حرفه‌ای داشته باشی؟ با گوشی هم میشه!",
      script: "۱. شروع با نما از قهوه و لپ‌تاپ در کافه دنج.\n۲. کات سریع به محیط دانشگاه و کتابخانه.\n۳. معرفی اپلیکیشن محتواچی برای ادیت خودکار.",
      caption: "اینم از پشت صحنه یک روز دانشجویی من! شما چطور درس می‌خونید؟ ☕️📚",
      hashtags: ["#ولاگ_دانشجویی", "#کافه_گردی", "#محتواچی", "#رشد_اینستاگرام"]
    });
  }
};
