const members = [
  { name: "Amr Tarek",       role: "Project Manager",  url: "https://www.tinkercad.com/things/cd2h1ylUbch/editel?returnTo=%2Fthings%2F0R1zLxNZbF6-amrs-team-project%3Fsharecode%3DIQeNwhHytSzylWXMKrNgo7XU5y-o8xs-WvRfWah6MyY&sharecode=Qk6mbj87jR81Fsz65YcriMYafQ55Je3KnhiaoLsxM7A" },
  { name: "Aziz Emad",       role: "Project Member",   url: "https://www.tinkercad.com/things/bKSWO1OStRS/editel?sharecode=Gql06uVMv7sn-d_w6dAhDgcAi1Hn16a39-08k8GxQEU" },
  { name: "Omar Anas",       role: "Project Member",   url: "https://www.tinkercad.com/things/3QXA7vGSLpC/editel?sharecode=jdeL2LYpX2f6qd5B-ssFultTXplbH3umQeUMdMIOo58" },
  { name: "Ahmed Amir",      role: "Project Member",   url: "https://www.tinkercad.com/things/a12AA6ZMH5J/editel?sharecode=dUHCFx92mB6UrH3FKnLJTE-Ev5m0jvmdnnIJSJpGSRY" },
  { name: "Omar Abdullah",   role: "Project Member",   url: "https://www.tinkercad.com/things/dejsuluaKFa/editel?sharecode=K_glpxGVfSU2LGeJMxP8N84_gjBJNr-z9vpNt7nlXyo" },
  { name: "Montaser Billah", role: "Project Member",   url: "https://www.tinkercad.com/things/1XGZqpk4Yvu/editel?sharecode=dOmJFvp_pmBKQj2xaftkOx-tXo-DnjIlQHH0bO8sZ-g" },
];

const translations = {
  en: {
    loaderText:   "Loading Assets",
    loaderTitle:  "Traffic Light Project",
    navAbout:     "About",
    navMembers:   "Members",
    chapterLabel: "Chapter I",
    h1: "Detect.", h2: "React.", h3: "Execute.",
    heroSub:      "Traffic Light Project — Engineering with purpose",
    supLabel:     "Supervision",
    supName:      "Under the supervision of<br><span>Mr. Mohamed Ali</span>",
    supDesc:      "This project was developed under the expert guidance and supervision of Mr. Mohamed Ali, whose direction shaped every stage of the work — from concept to completion.",
    membLabel:    "Project Members",
    membTitle:    "The Team",
    btnText:      "Open Project Link",
    footerText:   'This website was fully created by <strong>3mrLogic</strong> : <a href="https://www.3mr.site/" target="_blank" rel="noopener">3mr.site</a>',
    memberRole:   "Project Member",
    memberRole0:  "Project Manager",
  },
  ar: {
    loaderText:   "جاري تحميل الملفات",
    loaderTitle:  "مشروع إشارة المرور",
    navAbout:     "عن المشروع",
    navMembers:   "الأعضاء",
    chapterLabel: "الفصل الأول",
    h1: "كشف.", h2: "رد فعل.", h3: "تنفيذ.",
    heroSub:      "مشروع إشارة المرور — هندسة بهدف",
    supLabel:     "الإشراف",
    supName:      "تحت إشراف<br><span>الأستاذ محمد علي</span>",
    supDesc:      "تم تطوير هذا المشروع تحت إشراف وتوجيه الأستاذ محمد علي، الذي أشرف على كل مرحلة من مراحل العمل — من الفكرة حتى الإنجاز.",
    membLabel:    "أعضاء المشروع",
    membTitle:    "الفريق",
    btnText:      "فتح رابط المشروع",
    footerText:   'هذا الموقع تم إنشاؤه بالكامل بواسطة <strong>3mrLogic</strong> : <a href="https://www.3mr.site/" target="_blank" rel="noopener">3mr.site</a>',
    memberRole:   "عضو في المشروع",
    memberRole0:  "مدير المشروع",
  }
};

let lang = 'en';
