// 1) تجهيز بيانات العضو
const member = {
  name: "",
  age: 0,
  plan: "",
  hasSubscription: false
};

// 2) طلب البيانات من المستخدم
member.name = prompt("اكتب اسمك:") || "عضو الجيم";
member.age = Number(prompt("اكتب سنك:") || 0);
member.plan = prompt("اكتب نوع الخطة (سنوي / شهري / يومي):") || "";

const subscriptionAnswer = prompt("هل معاك اشتراك؟ اكتب yes أو no:");
member.hasSubscription = subscriptionAnswer === "yes";

// 3) التصريح بالدخول: يجب أن يكون العمر 18 سنة أو أكثر ومعه اشتراك
let accessMessage;
if (member.age >= 18 && member.hasSubscription) {
  accessMessage = "مسموح بالدخول";
} else {
  accessMessage = "غير مسموح بالدخول";
}

// 4) تحديد نوع العضوية باستخدام ||
let membershipType;
if (member.plan === "سنوي" || member.plan === "شهري") {
  membershipType = "عضو منتظم";
} else {
  membershipType = "زائر يومي";
}

// 5) تحديد عدد أيام الخطة باستخدام switch
let planDays;
switch (member.plan) {
  case "سنوي":
    planDays = "365 يوم";
    break;
  case "شهري":
    planDays = "30 يوم";
    break;
  case "يومي":
    planDays = "1 يوم";
    break;
  default:
    planDays = "خطة غير معروفة";
}

// 6) عرض التنبيه والكارت في الصفحة
const cardClass = member.age >= 18 && member.hasSubscription
  ? "card allowed"
  : "card denied";

const subscriptionWarning = !member.hasSubscription
  ? '<p class="warning">تنبيه: لازم تجدد الاشتراك</p>'
  : "";

document.write(`
  <div class="container">
    <section class="${cardClass}">
      <h1>مرحباً ${member.name}</h1>
      <h2>${accessMessage}</h2>
      <p><strong>العمر:</strong> ${member.age}</p>
      <p><strong>نوع العضوية:</strong> ${membershipType}</p>
      <p><strong>الخطة:</strong> ${member.plan || "لم يتم تحديدها"}</p>
      <p><strong>عدد أيام الخطة:</strong> ${planDays}</p>
      ${subscriptionWarning}
      <hr>
      <p>نتمنى لك تمريناً موفقاً!</p>
    </section>
  </div>
`);
