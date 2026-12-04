import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Award,
  BookOpen,
  CheckCircle2,
  XCircle,
  Lock,
  Sparkles,
  Printer,
  ChevronRight,
  ChevronLeft,
  RotateCcw,
  Building2,
  CreditCard,
  BarChart3,
  Plus,
  Trash2,
  Clock,
  Globe,
  Video,
  Camera,
  LogOut,
  KeyRound,
  GraduationCap,
  HeartHandshake,
  Copyright
} from 'lucide-react';

const LANGUAGES = [
  { code: 'no', label: 'Norsk', flag: '🇳🇴', dir: 'ltr' },
  { code: 'en', label: 'English', flag: '🇬🇧', dir: 'ltr' },
  { code: 'pl', label: 'Polski', flag: '🇵🇱', dir: 'ltr' },
  { code: 'es', label: 'Español', flag: '🇪🇸', dir: 'ltr' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪', dir: 'ltr' },
  { code: 'ar', label: 'العربية', flag: '🇸🇦', dir: 'rtl' }
];

const UI_STRINGS = {
  no: {
    appName: 'TryggPåHjul 12+',
    subtitle: 'Sykkel- og elsparkesykkelsertifikat • Sola & Stavanger Pilot',
    selectRoleTitle: 'Velg innloggingsprofil',
    selectRoleDesc: 'Velg hvem du er for å åpne riktig del av plattformen.',
    roleChildTitle: 'Elev / Barn (12–15 år)',
    roleChildDesc: 'Reklamefri læring i 6 kategorier, 22 eksamensspørsmål, pilotfilmer og eget sertifikat.',
    roleParentTitle: 'Forelder / Foresatt',
    roleParentDesc: 'Administrer barneprofiler, lås opp prøve med Vipps/kort og følg fremgangen.',
    roleTeacherTitle: 'Skole / Lærer',
    roleTeacherDesc: 'Se hele klassen, finn vanskelige temaer (Topp 3) og bestill gruppepakker (EHF).',
    pinLabel: 'Skriv inn 6-tegns elevkode (PIN)',
    fillDemoPin: 'Bruk demokode (SOLA12)',
    loginChildBtn: 'Start opplæring',
    loginParentVipps: 'Logg inn med Vipps (Demo)',
    loginParentEmail: 'Logg inn med e-post',
    loginTeacherFeide: 'Logg inn med Feide (Demo)',
    loginTeacherEmail: 'Logg inn med skole-e-post',
    logoutSwitch: 'Bytt konto / Logg ut',
    tabCategories: '6 Kategorier',
    tabExam: 'Eksamen (22 spørsmål)',
    tabMedia: 'Bilder & Pilotfilmer',
    tabCertificate: 'Kompetansebevis',
    adFreeBadge: '100 % reklamefri elevsone (GDPR-sikret)',
    startExamBtn: 'Start eksamen (22 spørsmål • 15 min)',
    practiceCatBtn: 'Øv på denne kategorien',
    nextBtn: 'Neste spørsmål',
    prevBtn: 'Forrige',
    finishExamBtn: 'Fullfør og se resultat',
    passedTitle: 'Gratulerer! Du bestod teoriprøven!',
    failedTitle: 'Nesten! Øv litt mer og prøv igjen.',
    passRequirement: 'Krav for bestått: minst 18 av 22 riktige (82 %)',
    printCertBtn: 'Skriv ut / Lagre PDF-bevis',
    ipNoticeBtn: 'Opphavsrett & IP'
  },
  en: {
    appName: 'TryggPåHjul 12+',
    subtitle: 'Bicycle & E-Scooter Certificate • Sola & Stavanger Pilot',
    selectRoleTitle: 'Choose Login Profile',
    selectRoleDesc: 'Select your role to open the dedicated portal.',
    roleChildTitle: 'Student / Child (12–15 yrs)',
    roleChildDesc: 'Ad-free learning across 6 categories, 22 exam questions, pilot videos & certificate.',
    roleParentTitle: 'Parent / Guardian',
    roleParentDesc: 'Manage child profiles, unlock exam via Vipps/card, and track progress.',
    roleTeacherTitle: 'School / Teacher',
    roleTeacherDesc: 'Monitor class progress, identify weak topics (Top 3), and order school packages (EHF).',
    pinLabel: 'Enter 6-character student PIN code',
    fillDemoPin: 'Use demo code (SOLA12)',
    loginChildBtn: 'Start Learning',
    loginParentVipps: 'Continue with Vipps (Demo)',
    loginParentEmail: 'Sign in with Email',
    loginTeacherFeide: 'Sign in with Feide (Demo)',
    loginTeacherEmail: 'Sign in with School Email',
    logoutSwitch: 'Switch Account / Logout',
    tabCategories: '6 Categories',
    tabExam: 'Exam (22 Questions)',
    tabMedia: 'Photos & Pilot Films',
    tabCertificate: 'Certificate',
    adFreeBadge: '100% Ad-Free Youth Zone (GDPR Compliant)',
    startExamBtn: 'Start Exam (22 Questions • 15 min)',
    practiceCatBtn: 'Practice this category',
    nextBtn: 'Next Question',
    prevBtn: 'Previous',
    finishExamBtn: 'Finish & See Score',
    passedTitle: 'Congratulations! You passed the theory test!',
    failedTitle: 'Almost there! Review weak spots and try again.',
    passRequirement: 'Passing score: at least 18 of 22 correct (82%)',
    printCertBtn: 'Print / Save PDF Certificate',
    ipNoticeBtn: 'Copyright & IP'
  },
  pl: {
    appName: 'TryggPåHjul 12+',
    subtitle: 'Karta Rowerowa i Hulajnogowa • Pilotaż Sola & Stavanger',
    selectRoleTitle: 'Wybierz profil logowania',
    selectRoleDesc: 'Wybierz swoją rolę, aby przejść do odpowiedniego panelu.',
    roleChildTitle: 'Uczeń / Dziecko (12–15 lat)',
    roleChildDesc: 'Nauka bez reklam w 6 kategoriach, 22 pytania egzaminacyjne, filmy pilotażowe i certyfikat.',
    roleParentTitle: 'Rodzic / Opiekun',
    roleParentDesc: 'Zarządzaj profilami dzieci, opłać dostęp przez Vipps/kartę i śledź postępy.',
    roleTeacherTitle: 'Szkoła / Nauczyciel',
    roleTeacherDesc: 'Podgląd całej klasy, analiza trudnych tematów (Top 3) i pakiety grupowe (EHF).',
    pinLabel: 'Wpisz 6-znakowy kod dostępu ucznia (PIN)',
    fillDemoPin: 'Użyj kodu demo (SOLA12)',
    loginChildBtn: 'Rozpocznij naukę',
    loginParentVipps: 'Zaloguj przez Vipps (Demo)',
    loginParentEmail: 'Zaloguj przez e-mail',
    loginTeacherFeide: 'Zaloguj przez Feide (Demo)',
    loginTeacherEmail: 'Zaloguj przez e-mail szkolny',
    logoutSwitch: 'Zmień konto / Wyloguj',
    tabCategories: '6 Kategorii',
    tabExam: 'Egzamin (22 pytania)',
    tabMedia: 'Zdjęcia i Filmy Pilotażowe',
    tabCertificate: 'Certyfikat',
    adFreeBadge: 'Strefa 100% bez reklam dla dzieci (RODO / GDPR)',
    startExamBtn: 'Rozpocznij egzamin (22 pytania • 15 min)',
    practiceCatBtn: 'Ćwicz tę kategorię',
    nextBtn: 'Następne pytanie',
    prevBtn: 'Poprzednie',
    finishExamBtn: 'Zakończ i sprawdź wynik',
    passedTitle: 'Gratulacje! Zdałeś egzamin teoretyczny!',
    failedTitle: 'Prawie! Powtórz trudniejsze tematy i spróbuj ponownie.',
    passRequirement: 'Próg zdania: minimum 18 z 22 poprawnych (82%)',
    printCertBtn: 'Drukuj / Zapisz certyfikat PDF',
    ipNoticeBtn: 'Prawa autorskie i IP'
  },
  es: {
    appName: 'TryggPåHjul 12+',
    subtitle: 'Certificado de Bicicleta y Patinete • Piloto Sola & Stavanger',
    selectRoleTitle: 'Elige tu perfil de acceso',
    selectRoleDesc: 'Selecciona tu rol para abrir el portal correspondiente.',
    roleChildTitle: 'Estudiante / Niño (12–15 años)',
    roleChildDesc: 'Aprendizaje sin anuncios en 6 categorías, 22 preguntas de examen y certificado.',
    roleParentTitle: 'Padre / Tutor',
    roleParentDesc: 'Gestiona perfiles, desbloquea exámenes con Vipps/tarjeta y sigue el progreso.',
    roleTeacherTitle: 'Escuela / Profesor',
    roleTeacherDesc: 'Supervisa la clase, detecta temas difíciles (Top 3) y gestiona paquetes escolares.',
    pinLabel: 'Introduce el código PIN de 6 caracteres',
    fillDemoPin: 'Usar código demo (SOLA12)',
    loginChildBtn: 'Comenzar aprendizaje',
    loginParentVipps: 'Entrar con Vipps (Demo)',
    loginParentEmail: 'Entrar con correo',
    loginTeacherFeide: 'Entrar con Feide (Demo)',
    loginTeacherEmail: 'Entrar con correo escolar',
    logoutSwitch: 'Cambiar cuenta / Salir',
    tabCategories: '6 Categorías',
    tabExam: 'Examen (22 preguntas)',
    tabMedia: 'Fotos y Videos Piloto',
    tabCertificate: 'Certificado',
    adFreeBadge: 'Zona 100% libre de anuncios (RGPD)',
    startExamBtn: 'Iniciar examen (22 preguntas • 15 min)',
    practiceCatBtn: 'Practicar categoría',
    nextBtn: 'Siguiente',
    prevBtn: 'Anterior',
    finishExamBtn: 'Finalizar y ver nota',
    passedTitle: '¡Felicidades! ¡Has aprobado el examen teórico!',
    failedTitle: '¡Casi! Repasa los errores e inténtalo de nuevo.',
    passRequirement: 'Aprobado: mínimo 18 de 22 correctas (82%)',
    printCertBtn: 'Imprimir / Guardar PDF',
    ipNoticeBtn: 'Derechos de autor e IP'
  },
  de: {
    appName: 'TryggPåHjul 12+',
    subtitle: 'Fahrrad- & E-Scooter-Zertifikat • Pilot Sola & Stavanger',
    selectRoleTitle: 'Anmeldeprofil wählen',
    selectRoleDesc: 'Wähle deine Rolle, um den passenden Bereich zu öffnen.',
    roleChildTitle: 'Schüler / Kind (12–15 Jahre)',
    roleChildDesc: 'Werbefreies Lernen in 6 Kategorien, 22 Prüfungsfragen, Pilotfilme & Zertifikat.',
    roleParentTitle: 'Eltern / Erziehungsberechtigte',
    roleParentDesc: 'Kinderprofile verwalten, Prüfung per Vipps/Karte freischalten & Fortschritt sehen.',
    roleTeacherTitle: 'Schule / Lehrkraft',
    roleTeacherDesc: 'Klassenfortschritt einsehen, Schwachstellen erkennen (Top 3) & Schulpakete buchen.',
    pinLabel: '6-stelligen Schüler-PIN eingeben',
    fillDemoPin: 'Demo-Code nutzen (SOLA12)',
    loginChildBtn: 'Lernen starten',
    loginParentVipps: 'Mit Vipps anmelden (Demo)',
    loginParentEmail: 'Mit E-Mail anmelden',
    loginTeacherFeide: 'Mit Feide anmelden (Demo)',
    loginTeacherEmail: 'Mit Schul-E-Mail anmelden',
    logoutSwitch: 'Konto wechseln / Abmelden',
    tabCategories: '6 Kategorien',
    tabExam: 'Prüfung (22 Fragen)',
    tabMedia: 'Bilder & Pilotfilme',
    tabCertificate: 'Zertifikat',
    adFreeBadge: '100 % werbefreie Lernzone (DSGVO)',
    startExamBtn: 'Prüfung starten (22 Fragen • 15 Min.)',
    practiceCatBtn: 'Kategorie üben',
    nextBtn: 'Nächste Frage',
    prevBtn: 'Zurück',
    finishExamBtn: 'Abschließen & Ergebnis',
    passedTitle: 'Herzlichen Glückwunsch! Prüfung bestanden!',
    failedTitle: 'Fast geschafft! Wiederhole die Themen und versuche es erneut.',
    passRequirement: 'Bestehensgrenze: mindestens 18 von 22 richtig (82 %)',
    printCertBtn: 'Zertifikat drucken / PDF',
    ipNoticeBtn: 'Urheberrecht & IP'
  },
  ar: {
    appName: 'TryggPåHjul 12+',
    subtitle: 'شهادة الدراجة والسكوتر الكهربائي • مشروع سولا وستافنجر',
    selectRoleTitle: 'اختر ملف تسجيل الدخول',
    selectRoleDesc: 'اختر دورك لفتح البوابة المناسبة.',
    roleChildTitle: 'طالب / طفل (12–15 سنة)',
    roleChildDesc: 'تعلم خالٍ من الإعلانات في 6 فئات، 22 سؤال اختبار، أفلام تجريبية وشهادة.',
    roleParentTitle: 'ولي الأمر',
    roleParentDesc: 'إدارة ملفات الأطفال، تفعيل الاختبار عبر Vipps/البطاقة ومتابعة التقدم.',
    roleTeacherTitle: 'المدرسة / المعلم',
    roleTeacherDesc: 'متابعة الفصل، تحليل المواضيع الصعبة (أهم 3) وطلب باقات المدارس.',
    pinLabel: 'أدخل رمز الطالب المكون من 6 أحرف (PIN)',
    fillDemoPin: 'استخدم الرمز التجريبي (SOLA12)',
    loginChildBtn: 'ابدأ التعلم',
    loginParentVipps: 'تسجيل الدخول عبر Vipps',
    loginParentEmail: 'تسجيل الدخول بالبريد الإلكتروني',
    loginTeacherFeide: 'تسجيل الدخول عبر Feide',
    loginTeacherEmail: 'تسجيل الدخول ببريد المدرسة',
    logoutSwitch: 'تبديل الحساب / خروج',
    tabCategories: '6 فئات تعليمية',
    tabExam: 'الاختبار (22 سؤالاً)',
    tabMedia: 'صور وأفلام تجريبية',
    tabCertificate: 'شهادة الكفاءة',
    adFreeBadge: 'منطقة تعليمية خالية من الإعلانات 100%',
    startExamBtn: 'بدء الاختبار (22 سؤالاً • 15 دقيقة)',
    practiceCatBtn: 'تدرب على هذه الفئة',
    nextBtn: 'السؤال التالي',
    prevBtn: 'السابق',
    finishExamBtn: 'إنهاء وعرض النتيجة',
    passedTitle: 'تهانينا! لقد اجتزت الاختبار النظري بنجاح!',
    failedTitle: 'اقتربت! راجع الأخطاء وحاول مرة أخرى.',
    passRequirement: 'شرط النجاح: 18 إجابة صحيحة على الأقل من 22',
    printCertBtn: 'طباعة / حفظ الشهادة PDF',
    ipNoticeBtn: 'حقوق الملكية الفكرية'
  }
};

const CATEGORIES = [
  {
    id: 'blindsone',
    color: 'from-amber-500 to-orange-600',
    badgeBg: 'bg-amber-50 text-amber-800 border-amber-200',
    titleNo: 'Blindsone & Store kjøretøy',
    titlePl: 'Martwe pole i duże pojazdy',
    titleEn: 'Blind Spots & Heavy Vehicles',
    summaryNo: 'Lastebiler og busser har store blindsoner på høyre side og rett foran. Hold deg alltid godt bak.',
    summaryPl: 'Ciężarówki i autobusy mają ogromne martwe pole z prawej strony i z przodu. Zawsze trzymaj się za nimi.'
  },
  {
    id: 'vikeplikt',
    color: 'from-rose-500 to-red-600',
    badgeBg: 'bg-rose-50 text-rose-800 border-rose-200',
    titleNo: 'Vikeplikt & Kryss',
    titlePl: 'Pierwszeństwo i skrzyżowania',
    titleEn: 'Right of Way & Intersections',
    summaryNo: 'Høyreregelen, vikepliktskilt og regler når du krysser gangfelt på sykkel eller elsparkesykkel.',
    summaryPl: 'Zasada prawej ręki, znaki ustąpienia pierwszeństwa oraz przejazd vs przeprowadzanie przez pasy.'
  },
  {
    id: 'fortau',
    color: 'from-sky-500 to-blue-600',
    badgeBg: 'bg-sky-50 text-sky-800 border-sky-200',
    titleNo: 'Fortau, Fart & Fotgjengere',
    titlePl: 'Chodnik, prędkość i piesi',
    titleEn: 'Sidewalks, Speed & Pedestrians',
    summaryNo: 'På fortau gjelder gangfart (ca. 6 km/t). Fotgjengere har alltid førsteprioritet.',
    summaryPl: 'Na chodniku obowiązuje prędkość pieszego (ok. 6 km/h). Piesi mają zawsze pierwszeństwo.'
  },
  {
    id: 'skilt',
    color: 'from-indigo-500 to-violet-600',
    badgeBg: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    titleNo: 'Trafikkskilt & Oppmerking',
    titlePl: 'Znaki drogowe i oznakowanie',
    titleEn: 'Traffic Signs & Road Markings',
    summaryNo: 'Forbudsskilt, påbudsskilt, gang- og sykkelvei samt sykkelfelt i norske byer.',
    summaryPl: 'Znaki zakazu, nakazu, drogi pieszo-rowerowe oraz pasy dla rowerów w norweskich miastach.'
  },
  {
    id: 'sikkerhet',
    color: 'from-emerald-500 to-teal-600',
    badgeBg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    titleNo: 'Sikkerhet, Hjelm & Passasjerer',
    titlePl: 'Bezpieczeństwo, kask i pasażerowie',
    titleEn: 'Safety, Helmet & Passengers',
    summaryNo: 'Påbudt hjelm under 15 år, forbud mot to på én elsparkesykkel og kontroll av bremser.',
    summaryPl: 'Obowiązkowy kask poniżej 15 lat, zakaz jazdy we dwójkę na hulajnodze oraz kontrola hamulców.'
  },
  {
    id: 'morkekjoring',
    color: 'from-slate-700 to-slate-900',
    badgeBg: 'bg-slate-100 text-slate-800 border-slate-300',
    titleNo: 'Mørkekjøring, Refleks & Vått føre',
    titlePl: 'Jazda po zmroku, odblaski i mokra nawierzchnia',
    titleEn: 'Night Riding, Reflectors & Wet Roads',
    summaryNo: 'Hvitt lys foran, rødt lys bak, refleks og dobbelt så lang bremselengde på våt asfalt i Rogaland.',
    summaryPl: 'Białe światło z przodu, czerwone z tyłu, odblaski i dwukrotnie dłuższa droga hamowania na mokrym asfalcie.'
  }
];

const QUESTIONS_22 = [
  {
    id: 1,
    cat: 'blindsone',
    qNo: 'Du kommer opp på høyre side av en stor lastebil som blinker til høyre i et kryss. Hva er det tryggeste du kan gjøre?',
    qPl: 'Dojeżdżasz z prawej strony do dużej ciężarówki, która sygnalizuje skręt w prawo na skrzyżowaniu. Co jest najbezpieczniejsze?',
    optsNo: [
      'Kjøre raskt forbi på høyre side før lastebilen svinger.',
      'Bremse ned og holde deg godt bak lastebilen til den har svingt.',
      'Kjøre helt inntil døren på lastebilen så sjåføren ser deg.'
    ],
    optsPl: [
      'Szybko przejechać z prawej strony, zanim ciężarówka skręci.',
      'Zahamować i zostać wyraźnie za ciężarówką, aż zakończy skręt.',
      'Podjechać tuż pod drzwi kabiny, aby kierowca Cię zobaczył.'
    ],
    correct: 1,
    expNo: 'Lastebiler har en stor blindsone på høyre side. Sjåføren kan ikke se deg der, og bakhjulene svinger tett inntil fortauet.',
    expPl: 'Ciężarówki mają duże martwe pole z prawej strony. Kierowca Cię tam nie widzi, a tylne koła ścinają zakręt blisko krawężnika.'
  },
  {
    id: 2,
    cat: 'blindsone',
    qNo: 'Hvordan vet du om sjåføren i en buss eller varebil kan se deg?',
    qPl: 'Skąd wiesz, czy kierowca autobusu lub samochodu dostawczego Cię widzi?',
    optsNo: [
      'Hvis du ser sjåførens ansikt i sidespeilet, kan sjåføren også se deg.',
      'Sjåfører i høye biler ser alltid alt rundt hele kjøretøyet.',
      'Så lenge du har på deg gul jakke, er det ingen blindsone.'
    ],
    optsPl: [
      'Jeśli widzisz twarz kierowcy w lusterku bocznym, kierowca również widzi Ciebie.',
      'Kierowcy wysokich pojazdów zawsze widzą wszystko wokół całego auta.',
      'Dopóki masz żółtą kurtkę, martwe pole nie istnieje.'
    ],
    correct: 0,
    expNo: 'Blikkontakt i speilet er hovedregelen: Kan ikke du se sjåføren i speilet, kan heller ikke sjåføren se deg.',
    expPl: 'Kontakt wzrokowy w lusterku to podstawowa zasada: jeśli nie widzisz kierowcy w lusterku, on nie widzi Ciebie.'
  },
  {
    id: 3,
    cat: 'blindsone',
    qNo: 'En leddbuss står ved et busstopp og blinker ut i veibanen. Hva bør du gjøre når du kommer bakfra på sykkel?',
    qPl: 'Autobus przegubowy stoi na przystanku i włącza kierunkowskaz do włączenia się do ruchu. Co robisz, nadjeżdżając z tyłu na rowerze?',
    optsNo: [
      'Smette forbi på venstre side i full fart.',
      'Vente bak bussen til den har kjørt ut, fordi bakenden svinger ut mot siden.',
      'Kjøre inn på fortauet i høy fart uten å bremse.'
    ],
    optsPl: [
      'Przemknąć z lewej strony na pełnej prędkości.',
      'Poczekać za autobusem, aż ruszy, ponieważ tył autobusu zachodzi na bok.',
      'Wjechać z dużą prędkością na chodnik bez hamowania.'
    ],
    correct: 1,
    expNo: 'Lange kjøretøy og leddbusser svinger ut med bakenden når de kjører ut fra holdeplass. Hold god avstand bak.',
    expPl: 'Długie pojazdy i autobusy przegubowe zachodzą tyłem przy ruszaniu z przystanku. Zachowaj bezpieczny odstęp z tyłu.'
  },
  {
    id: 4,
    cat: 'vikeplikt',
    qNo: 'Du kjører elsparkesykkel på en gang- og sykkelvei og skal krysse en bilvei over et vanlig gangfelt uten trafikklys. Hva gjelder?',
    qPl: 'Jedziesz hulajnogą po ścieżce pieszo-rowerowej i chcesz przejechać przez jezdnię po zwykłym przejściu dla pieszych bez sygnalizacji. Co obowiązuje?',
    optsNo: [
      'Bilene har alltid vikeplikt for deg når du kjører over gangfeltet.',
      'Du har vikeplikt for bilene hvis du kjører over, men blir regnet som fotgjenger hvis du går av og triller.',
      'Du har forkjørsrett hvis du bruker ringeklokken.'
    ],
    optsPl: [
      'Auta mają zawsze obowiązek ustąpić Ci pierwszeństwa, gdy przejeżdżasz po pasach.',
      'Masz obowiązek ustąpić autom, gdy jedziesz, ale stajesz się pieszym, gdy zejdziesz i prowadzisz hulajnogę.',
      'Masz pierwszeństwo, jeśli użyjesz dzwonka.'
    ],
    correct: 1,
    expNo: 'På sykkel og elsparkesykkel har du vikeplikt for biler når du krysser gangfelt kjørende. Går du av og triller, må bilene stoppe for deg.',
    expPl: 'Jadąc na rowerze lub hulajnodze przez pasy, musisz ustąpić autom. Gdy zejdziesz i prowadzisz pojazd, auta muszą ustąpić Tobie.'
  },
  {
    id: 5,
    cat: 'vikeplikt',
    qNo: 'Du sykler i veibanen i et boligområde uten skilt, og en bil kommer fra høyre i et kryss. Hva gjelder?',
    qPl: 'Jedziesz rowerem po jezdni w strefie mieszkalnej bez znaków, a z prawej strony na skrzyżowaniu nadjeżdża samochód. Co obowiązuje?',
    optsNo: [
      'Høyreregelen gjelder – du har vikeplikt for bilen fra høyre.',
      'Syklister har alltid forkjørsrett i boligområder.',
      'Den som kjører fortest kjører først.'
    ],
    optsPl: [
      'Obowiązuje zasada prawej ręki – musisz ustąpić pierwszeństwa autu z prawej strony.',
      'Rowerzyści mają zawsze pierwszeństwo w strefach mieszkalnych.',
      'Ten, kto jedzie szybciej, przejeżdża pierwszy.'
    ],
    correct: 0,
    expNo: 'Når du sykler eller kjører elsparkesykkel i veibanen, er du kjørende og må følge høyreregelen på lik linje med biler.',
    expPl: 'Gdy jedziesz rowerem lub hulajnogą po jezdni, jesteś kierującym i obowiązuje Cię zasada prawej ręki tak samo jak samochody.'
  },
  {
    id: 6,
    cat: 'vikeplikt',
    qNo: 'Du kommer ut fra en gang- og sykkelvei og skal svinge inn på en bilvei. Hvem har vikeplikt?',
    qPl: 'Wyjeżdżasz ze ścieżki pieszo-rowerowej i chcesz wjechać na jezdnię. Kto musi ustąpić pierwszeństwa?',
    optsNo: [
      'Du har vikeplikt for all trafikk på veien du kjører inn på.',
      'Bilene på veien har vikeplikt for deg.',
      'Ingen har vikeplikt.'
    ],
    optsPl: [
      'Ty masz obowiązek ustąpić pierwszeństwa wszystkim pojazdom na drodze, na którą wjeżdżasz.',
      'Samochody na drodze mają obowiązek ustąpić Tobie.',
      'Nikt nie ma obowiązku ustępowania pierwszeństwa.'
    ],
    correct: 0,
    expNo: 'Når du kommer fra fortau, gang- og sykkelvei eller gårdsplass inn på en vei, har du alltid vikeplikt.',
    expPl: 'Wjeżdżając na jezdnię z chodnika, ścieżki pieszo-rowerowej lub podwórka, zawsze masz obowiązek ustąpić pierwszeństwa.'
  },
  {
    id: 7,
    cat: 'vikeplikt',
    qNo: 'I et lyskryss lyser trafikklyset grønt for deg, men det er fortsatt en fotgjenger midt i gangfeltet. Hva gjør du?',
    qPl: 'Na skrzyżowaniu ze światłami masz zielone światło, ale na przejściu wciąż znajduje się pieszy. Co robisz?',
    optsNo: [
      'Kjører tett forbi fotgjengeren fordi du har grønt lys.',
      'Bremser ned og lar fotgjengeren komme trygt over før du kjører.',
      'Roper at fotgjengeren må løpe.'
    ],
    optsPl: [
      'Przejeżdżasz tuż obok pieszego, ponieważ masz zielone światło.',
      'Hamujesz i pozwalasz pieszemu bezpiecznie zejść z przejścia, zanim ruszysz.',
      'Krzyczysz, żeby pieszy biegł.'
    ],
    correct: 1,
    expNo: 'Selv på grønt lys skal du alltid vise hensyn og la fotgjengere som allerede er ute i veibanen krysse ferdig.',
    expPl: 'Nawet na zielonym świetle musisz zachować ostrożność i pozwolić pieszym będącym już na przejściu bezpiecznie je opuścić.'
  },
  {
    id: 8,
    cat: 'fortau',
    qNo: 'Hva er høyeste tillatte hastighet for elsparkesykkel i Norge?',
    qPl: 'Jaka jest maksymalna dozwolona prędkość konstrukcyjna hulajnogi elektrycznej w Norwegii?',
    optsNo: [
      '20 km/t.',
      '30 km/t.',
      '45 km/t.'
    ],
    optsPl: [
      '20 km/h.',
      '30 km/h.',
      '45 km/h.'
    ],
    correct: 0,
    expNo: 'Små elektriske kjøretøy har en lovpålagt fartssperre på 20 km/t i Norge.',
    expPl: 'Małe pojazdy elektryczne mają w Norwegii ustawowe ograniczenie prędkości do 20 km/h.'
  },
  {
    id: 9,
    cat: 'fortau',
    qNo: 'Du kjører på et fortau der det går flere fotgjengere. Hva er riktig fart og adferd?',
    qPl: 'Jedziesz po chodniku, po którym idzie kilku pieszych. Jaka prędkość i zachowanie są prawidłowe?',
    optsNo: [
      'Holde 20 km/t og kjøre slalåm mellom fotgjengerne.',
      'Tilpasse farten til gangfart (ca. 6 km/t) og holde god avstand.',
      'Bruk ringeklokken hele tiden så folk hopper til side.'
    ],
    optsPl: [
      'Utrzymywać 20 km/h i jechać slalomem między pieszymi.',
      'Dostosować prędkość do tempa pieszego (ok. 6 km/h) i zachować bezpieczny odstęp.',
      'Dzwonić bez przerwy, aby ludzie odskakiwali na bok.'
    ],
    correct: 1,
    expNo: 'Du kan bare bruke fortau når det er lite fotgjengere, og du skal alltid passere i gangfart (ca. 6 km/t) med god avstand.',
    expPl: 'Z chodnika można korzystać tylko przy małym ruchu pieszych, a mijać ich wolno wyłącznie z prędkością pieszego (ok. 6 km/h) i z dużym odstępem.'
  },
  {
    id: 10,
    cat: 'fortau',
    qNo: 'Hvor er det forbudt å kjøre med elsparkesykkel eller sykkel?',
    qPl: 'Gdzie zabroniona jest jazda hulajnogą elektryczną lub rowerem?',
    optsNo: [
      'På motorvei og motortrafikkvei.',
      'På sykkelfelt i byen.',
      'På gang- og sykkelvei.'
    ],
    optsPl: [
      'Na autostradzie i drodze ekspresowej (motorvei / motortrafikkvei).',
      'Na pasie rowerowym w mieście.',
      'Na drodze pieszo-rowerowej.'
    ],
    correct: 0,
    expNo: 'Motorvei og motortrafikkvei er strengt forbudt for sykkel og elsparkesykkel.',
    expPl: 'Wjazd rowerem lub hulajnogą elektryczną na autostradę lub drogę ekspresową jest surowo zabroniony.'
  },
  {
    id: 11,
    cat: 'fortau',
    qNo: 'Du nærmer deg en uoversiktlig sving på en gang- og sykkelvei. Hva gjør du?',
    qPl: 'Zbliżasz się do nieprzejrzystego zakrętu na drodze pieszo-rowerowej. Co robisz?',
    optsNo: [
      'Holder deg til høyre og senker farten slik at du kan stoppe på kort varsel.',
      'Kutter svingen på venstre side for å holde farten oppe.',
      'Øker farten så du kommer fort gjennom svingen.'
    ],
    optsPl: [
      'Trzymasz się prawej strony i zwalniasz tak, aby móc zatrzymać się w każdej chwili.',
      'Ścinasz zakręt lewą stroną, aby utrzymać prędkość.',
      'Przyspieszasz, aby szybko pokonać zakręt.'
    ],
    correct: 0,
    expNo: 'Hold alltid til høyre og tilpass farten etter sikten foran deg.',
    expPl: 'Zawsze trzymaj się prawej strony i dostosuj prędkość do widoczności przed sobą.'
  },
  {
    id: 12,
    cat: 'skilt',
    qNo: 'Hva betyr et trekantet skilt med rød kant og spissen pekende nedover?',
    qPl: 'Co oznacza trójkątny znak z czerwoną obwódką skierowany wierzchołkiem w dół?',
    optsNo: [
      'Vikeplikt – du må vike for kryssende trafikk.',
      'Påbudt sykkelvei.',
      'Parkering tillatt.'
    ],
    optsPl: [
      'Ustąp pierwszeństwa – musisz przepuścić ruch poprzeczny.',
      'Nakaz jazdy drogą dla rowerów.',
      'Parking dozwolony.'
    ],
    correct: 0,
    expNo: 'Vikepliktskiltet (skilt 202) betyr at du har vikeplikt for kjørende trafikk fra begge sider.',
    expPl: 'Znak ustąpienia pierwszeństwa (znak 202) oznacza obowiązek przepuszczenia pojazdów z obu stron.'
  },
  {
    id: 13,
    cat: 'skilt',
    qNo: 'Hva betyr et blått, rundt skilt med hvit sykkel og fotgjenger uten skillelinje?',
    qPl: 'Co oznacza okrągły niebieski znak z białym symbolem roweru i pieszego bez linii rozdzielającej?',
    optsNo: [
      'Gang- og sykkelvei – felles areal der du må ta ekstra hensyn til fotgjengere.',
      'Kun for biler og mopeder.',
      'Forbudt for sykkel og elsparkesykkel.'
    ],
    optsPl: [
      'Droga pieszo-rowerowa – wspólna przestrzeń, gdzie musisz szczególnie uważać na pieszych.',
      'Tylko dla samochodów i motorowerów.',
      'Zakaz ruchu rowerów i hulajnóg elektrycznych.'
    ],
    correct: 0,
    expNo: 'Skilt 522 viser gang- og sykkelvei. Her deler du plassen med fotgjengere og må tilpasse farten.',
    expPl: 'Znak 522 oznacza drogę pieszo-rowerową. Dzielisz tu przestrzeń z pieszymi i musisz dostosować prędkość.'
  },
  {
    id: 14,
    cat: 'skilt',
    qNo: 'Du kommer til et rødt, åttekantet skilt der det står «STOPP». Hva må du gjøre?',
    qPl: 'Dojeżdżasz do czerwonego, ośmiokątnego znaku z napisem „STOPP”. Co musisz zrobić?',
    optsNo: [
      'Stanse helt opp ved stopplinjen (sette foten ned) og sjekke at det er klart før du kjører.',
      'Bare sakke litt ned hvis du ikke ser noen biler.',
      'Kjøre rett over hvis du er på elsparkesykkel.'
    ],
    optsPl: [
      'Zatrzymać się całkowicie przed linią stopu (postawić nogę na ziemi) i upewnić się, że droga jest wolna.',
      'Tylko lekko zwolnić, jeśli nie widać aut.',
      'Prjechać bez zatrzymania, jeśli jedziesz na hulajnodze.'
    ],
    correct: 0,
    expNo: 'Stoppskilt krever full stans – hjulene skal stå helt stille før du kjører videre.',
    expPl: 'Znak STOP wymaga całkowitego zatrzymania – koła muszą stanąć w miejscu, zanim ruszysz dalej.'
  },
  {
    id: 15,
    cat: 'skilt',
    qNo: 'Hvordan skal du parkere elsparkesykkelen eller sykkelen når du er ferdig med turen?',
    qPl: 'Jak należy zaparkować hulajnogę elektryczną lub rower po zakończeniu jazdy?',
    optsNo: [
      'Ryddig inntil vegg eller i stativ, slik at den ikke sperrer for blinde, rullestol eller barnevogn.',
      'Midt på fortauet eller foran inngangsdøren.',
      'Rett foran et gangfelt.'
    ],
    optsPl: [
      'Schludnie przy ścianie lub w stojaku, aby nie blokować przejścia niewidomym, wózkom inwalidzkim i dziecięcym.',
      'Na środku chodnika lub przed drzwiami wejściowymi.',
      'Bezpośrednio przed przejściem dla pieszych.'
    ],
    correct: 0,
    expNo: 'Feilparkerte elsparkesykler er svært farlige for svaksynte og rullestolbrukere, og kan gi parkeringsgebyr.',
    expPl: 'Źle zaparkowane hulajnogi są bardzo groźne dla osób niewidomych i na wózkach, a także grożą mandatem za parkowanie.'
  },
  {
    id: 16,
    cat: 'sikkerhet',
    qNo: 'Hvor mange personer har lov til å stå på én elsparkesykkel samtidig i Norge?',
    qPl: 'Ile osób może jednocześnie stać na jednej hulajnodze elektrycznej w Norwegii?',
    optsNo: [
      'Kun én person (føreren).',
      'To personer hvis begge har hjelm.',
      'To personer hvis de kjører under 10 km/t.'
    ],
    optsPl: [
      'Tylko jedna osoba (kierujący).',
      'Dwie osoby, jeśli obie mają kaski.',
      'Dwie osoby, jeśli jadą poniżej 10 km/h.'
    ],
    correct: 0,
    expNo: 'Det er strengt forbudt å være to på én elsparkesykkel. Det øker bremselengden kraftig og gjør den ustabil.',
    expPl: 'Jazda we dwie osoby na jednej hulajnodze jest surowo zabroniona. Drastycznie wydłuża drogę hamowania i odbiera stabilność.'
  },
  {
    id: 17,
    cat: 'sikkerhet',
    qNo: 'Hva sier reglene om bruk av hjelm på elsparkesykkel i Norge?',
    qPl: 'Co mówią przepisy o używaniu kasku na hulajnodze elektrycznej w Norwegii?',
    optsNo: [
      'Hjelm er påbudt for alle barn og unge under 15 år (og sterkt anbefalt for alle).',
      'Hjelm er kun nødvendig om vinteren.',
      'Hjelm er helt frivillig uansett alder.'
    ],
    optsPl: [
      'Kask jest obowiązkowy dla wszystkich dzieci i młodzieży poniżej 15 lat (i zalecany każdemu).',
      'Kask jest potrzebny tylko zimą.',
      'Kask jest całkowicie dobrowolny niezależnie od wieku.'
    ],
    correct: 0,
    expNo: 'I Norge er det påbudt med hjelm for alle under 15 år på elsparkesykkel. Hjelmen skal være festet med hakestropp.',
    expPl: 'W Norwegii kask jest obowiązkowy dla wszystkich poniżej 15. roku życia na hulajnodze elektrycznej i musi być zapięty.'
  },
  {
    id: 18,
    cat: 'sikkerhet',
    qNo: 'Kan du bruke mobiltelefonen i hånden eller høre på høy musikk med støydempende hodetelefoner mens du kjører?',
    qPl: 'Czy możesz trzymać telefon w ręku lub słuchać głośnej muzyki w słuchawkach wygłuszających podczas jazdy?',
    optsNo: [
      'Nei – bruk av håndholdt mobil er forbudt, og du må kunne høre trafikken rundt deg.',
      'Ja, så lenge du kjører på gang- og sykkelvei.',
      'Ja, hvis du bare sender en kort melding.'
    ],
    optsPl: [
      'Nie – używanie telefonu w ręku jest zabronione, a Ty musisz słyszeć ruch wokół siebie.',
      'Tak, o ile jedziesz drogą pieszo-rowerową.',
      'Tak, jeśli wysyłasz tylko krótką wiadomość.'
    ],
    correct: 0,
    expNo: 'Forbudet mot håndholdt mobil gjelder også på sykkel og elsparkesykkel. Du trenger både øyne og ører i trafikken.',
    expPl: 'Zakaz trzymania telefonu w dłoni dotyczy także rowerzystów i użytkowników hulajnóg. W ruchu potrzebujesz i wzroku, i słuchu.'
  },
  {
    id: 19,
    cat: 'sikkerhet',
    qNo: 'Hvorfor har en elsparkesykkel mye lengre bremselengde enn mange tror?',
    qPl: 'Dlaczego hulajnoga elektryczna ma znacznie dłuższą drogę hamowania, niż wielu osobom się wydaje?',
    optsNo: [
      'Fordi den har små hjul og høyt tyngdepunkt, slik at du kan miste balansen hvis du bråbremser.',
      'Fordi elsparkesykler ikke har bremser.',
      'Fordi bremsene bare virker i oppoverbakke.'
    ],
    optsPl: [
      'Ponieważ ma małe koła i wysoko położony środek ciężkości, więc przy gwałtownym hamowaniu łatwo stracić równowagę.',
      'Ponieważ hulajnogi elektryczne nie mają hamulców.',
      'Ponieważ hamulce działają tylko pod górę.'
    ],
    correct: 0,
    expNo: 'Små hjul gir mindre veigrep enn sykkelhjul. Bøy knærne lett og bruk begge bremsene kontrollert.',
    expPl: 'Małe koła dają mniejszą przyczepność niż koła roweru. Lekko ugnij kolana i używaj obu hamulców z wyczuciem.'
  },
  {
    id: 20,
    cat: 'morkekjoring',
    qNo: 'Hvilket lys skal være tent på sykkel og elsparkesykkel når du kjører i mørket eller skumringen?',
    qPl: 'Jakie światła muszą być włączone w rowerze i hulajnodze elektrycznej podczas jazdy po zmroku lub o zmierzchu?',
    optsNo: [
      'Hvitt eller gult lys foran, og rødt lys bak, samt refleks.',
      'Kun lommelykt på mobilen.',
      'Blått blinkende lys foran.'
    ],
    optsPl: [
      'Białe lub żółte światło z przodu oraz czerwone światło z tyłu, a także odblaski.',
      'Tylko latarka w telefonie.',
      'Niebieskie migające światło z przodu.'
    ],
    correct: 0,
    expNo: 'I mørket og i skumring er det påbudt med hvitt/gult lys foran og rødt lys bak, samt godkjente reflekser.',
    expPl: 'Po zmroku i o zmierzchu obowiązkowe jest białe/żółte światło z przodu, czerwone z tyłu oraz sprawne odblaski.'
  },
  {
    id: 21,
    cat: 'morkekjoring',
    qNo: 'Hvor stor forskjell utgjør refleks for hvor tidlig en bilist ser deg i mørket?',
    qPl: 'Jak dużą różnicę robi odblask dla tego, jak wcześnie kierowca auta zauważy Cię po zmroku?',
    optsNo: [
      'Uten refleks sees du på ca. 25–30 meter; med refleks på over 140 meters hold.',
      'Refleks virker bare når det er sol.',
      'Det er nesten ingen forskjell.'
    ],
    optsPl: [
      'Bez odblasku widać Cię z ok. 25–30 metrów; z odblaskiem z ponad 140 metrów.',
      'Odblask działa tylko w słoneczny dzień.',
      'Nie ma prawie żadnej różnicy.'
    ],
    correct: 0,
    expNo: 'Med refleks får bilisten 8–10 sekunder mer tid til å reagere i 50 km/t enn uten refleks.',
    expPl: 'Dzięki odblaskowi kierowca jadący 50 km/h ma 8–10 sekund więcej czasu na reakcję niż bez odblasku.'
  },
  {
    id: 22,
    cat: 'morkekjoring',
    qNo: 'Det regner og er våt asfalt eller løv på sykkelveien i Sola og Stavanger. Hvordan tilpasser du kjøringen?',
    qPl: 'Pada deszcz, a na ścieżce w Sola i Stavanger jest mokry asfalt lub liście. Jak dostosowujesz jazdę?',
    optsNo: [
      'Senker farten betydelig, bremser tidligere før kryss og unngår brå svinger på våte kumlokk og løv.',
      'Kjører som vanlig fordi dekkene aldri glir på våt asfalt.',
      'Bremser bare med forbremsen så hardt som mulig.'
    ],
    optsPl: [
      'Wyraźnie zmniejszasz prędkość, hamujesz wcześniej przed skrzyżowaniem i unikasz gwałtownych skrętów na mokrych studzienkach i liściach.',
      'Jedziesz jak zwykle, bo opony nigdy nie ślizgają się na mokrym asfalcie.',
      'Hamujesz wyłącznie przednim hamulcem z całej siły.'
    ],
    correct: 0,
    expNo: 'Våte kumlokk, brostein og høstløv er glatte som is for små hjul. Brems tidlig og rolig.',
    expPl: 'Mokre studzienki kanalizacyjne, bruk i jesienne liście są śliskie jak lód dla małych kół. Hamuj wcześnie i płynnie.'
  }
];

const PILOT_FILMS = [
  {
    id: 'film1',
    duration: '0:50',
    location: 'Sola ungdomsskole / Dysjaland',
    titleNo: 'Film 1: Start, balanse og bremselengde',
    titlePl: 'Film 1: Start, równowaga i droga hamowania',
    descNo: 'Demonstrasjon av riktig hjelmjustering, fotstilling og forskjellen på bremselengde på tørr vs. våt asfalt.',
    descPl: 'Pokaz prawidłowego zapięcia kasku, ustawienia stóp oraz różnicy drogi hamowania na suchym i mokrym asfalcie.',
    shots: [
      { time: '0:00–0:10', textNo: 'Nærbilde: Hjelm strammes riktig (to fingre under hakestropp) og én fot foran den andre.', textPl: 'Zbliżenie: Prawidłowe zapięcie kasku (dwa palce luzu) i ustawienie stóp na podeście.' },
      { time: '0:10–0:25', textNo: 'Sidebilde: Nedbremsing fra 20 km/t ved rød kjegle med begge bremser og lett bøyde knær.', textPl: 'Ujęcie z boku: Hamowanie z 20 km/h przy czerwonym pachołku oboma hamulcami i ugiętymi kolanami.' },
      { time: '0:25–0:40', textNo: 'Sammenligning: Kort bremselengde på tørr asfalt vs. dobbelt så lang på vått underlag.', textPl: 'Porównanie: Krótka droga hamowania na suchym vs. dwa razy dłuższa na mokrym asfalcie.' },
      { time: '0:40–0:50', textNo: 'Elev tester kunnskapen i TryggPåHjul-appen på mobil.', textPl: 'Uczeń sprawdza swoją wiedzę w aplikacji TryggPåHjul na telefonie.' }
    ]
  },
  {
    id: 'film2',
    duration: '0:55',
    location: 'Sykkelstamvegen / Hinna Park',
    titleNo: 'Film 2: Blindsone og fotgjengerfelt',
    titlePl: 'Film 2: Martwe pole i przejście dla pieszych',
    descNo: 'Perspektiv fra førerhuset i en varebil/lastebil samt riktig kryssing av fotgjengerfelt ved å gå av og trille.',
    descPl: 'Perspektywa z kabiny auta dostawczego/ciężarówki oraz prawidłowe pokonanie przejścia poprzez zejście z pojazdu.',
    shots: [
      { time: '0:00–0:15', textNo: 'POV fra førerhuset: Eleven står ved høyre forhjul – helt usynlig i speilene.', textPl: 'POV z kabiny kierowcy: Uczeń stoi przy prawym przednim kole – całkowicie niewidoczny w lusterkach.' },
      { time: '0:15–0:30', textNo: 'Eleven trekker 3 meter bak kjøretøyet og oppnår øyekontakt i sidespeilet.', textPl: 'Uczeń cofa się 3 metry za pojazd i nawiązuje kontakt wzrokowy w lusterku.' },
      { time: '0:30–0:45', textNo: 'Ved fotgjengerfelt: Stans ved fortauskant, gå av elsparkesykkelen og trill over.', textPl: 'Przy przejściu: Zatrzymanie przy krawężniku, zejście z hulajnogi i przeprowadzenie jej pieszo.' },
      { time: '0:45–0:55', textNo: 'Oppsummering: Blikkontakt og smarte valg redder liv på skoleveien.', textPl: 'Podsumowanie: Kontakt wzrokowy i mądre decyzje ratują życie w drodze do szkoły.' }
    ]
  },
  {
    id: 'film3',
    duration: '0:45',
    location: 'Solakrossen / Tananger',
    titleNo: 'Film 3: Mørkekjøring, refleks og fortau',
    titlePl: 'Film 3: Jazda po zmroku, odblaski i chodnik',
    descNo: 'Viser forskjellen på 25 meter uten refleks vs. 140 meter med lys og refleks, samt gangfart (6 km/t) på fortau.',
    descPl: 'Pokazuje różnicę między 25 m bez odblasku a 140 m ze światłami i odblaskiem oraz tempo 6 km/h na chodniku.',
    shots: [
      { time: '0:00–0:15', textNo: 'Skumring: Synlighet uten refleks (25–30 m) vs. med godkjent lys og refleks (>140 m).', textPl: 'Zmierzch: Widoczność bez odblasku (25–30 m) vs. z lampkami i odblaskiem (>140 m).' },
      { time: '0:15–0:32', textNo: 'På fortau: Rolig passering av fotgjenger med barnevogn i gangfart (maks 6 km/t).', textPl: 'Na chodniku: Spokojne minięcie pieszego z wózkiem w tempie pieszego (maks. 6 km/h).' },
      { time: '0:32–0:45', textNo: 'Tydelig regel: Én elsparkesykkel = én person.', textPl: 'Jasna zasada: Jedna hulajnoga = jedna osoba.' }
    ]
  },
  {
    id: 'film4',
    duration: '0:55',
    location: 'Hjemme i Sola & Skolegård',
    titleNo: 'Film 4: Foreldre, skole og kompetansebevis',
    titlePl: 'Film 4: Rodzice, szkoła i certyfikat',
    descNo: 'Slik samarbeider hjem og skole i TryggPåHjul 12+: reklamefri læring, klasseoversikt og eget sertifikat.',
    descPl: 'Jak dom i szkoła współpracują w TryggPåHjul 12+: nauka bez reklam, podgląd klasy i własny certyfikat.',
    shots: [
      { time: '0:00–0:15', textNo: 'Forelder og 12-åring åpner appen sammen hjemme – 100 % reklamefritt.', textPl: 'Rodzic i 12-latek otwierają aplikację razem w domu – 100% bez reklam.' },
      { time: '0:15–0:32', textNo: 'Lærer ser hvilke spørsmål klassen synes er vanskeligst og tar det opp i timen.', textPl: 'Nauczyciel widzi, które pytania są najtrudniejsze dla klasy, i omawia je na lekcji.' },
      { time: '0:32–0:55', textNo: 'Eleven viser frem TryggPåHjul-sertifikatet sitt og sykler trygt til skolen.', textPl: 'Uczeń pokazuje certyfikat TryggPåHjul i bezpiecznie jedzie do szkoły.' }
    ]
  }
];

const PHOTO_CARDS = [
  {
    id: 'p1',
    titleNo: 'Hjelm og balanse før start',
    titlePl: 'Kask i równowaga przed startem',
    captionNo: 'Påbudt hjelm under 15 år. Sjekk bremser og ringeklokke før hver tur.',
    captionPl: 'Obowiązkowy kask poniżej 15 lat. Sprawdź hamulce i dzwonek przed każdą jazdą.',
    diagram: 'safety'
  },
  {
    id: 'p2',
    titleNo: 'Blindsone ved lastebil og buss',
    titlePl: 'Martwe pole przy ciężarówce i autobusie',
    captionNo: 'Aldri kjør inn på høyre side av en lastebil som skal svinge i kryss.',
    captionPl: 'Nigdy nie wjeżdżaj z prawej strony ciężarówki skręcającej na skrzyżowaniu.',
    diagram: 'blindspot'
  },
  {
    id: 'p3',
    titleNo: 'Gangfelt: Gå av og trill',
    titlePl: 'Przejście dla pieszych: Zejdź i prowadź',
    captionNo: 'Bilene har bare vikeplikt for deg på gangfelt når du går av og triller kjøretøyet.',
    captionPl: 'Auta mają obowiązek ustąpić Ci na pasach dopiero wtedy, gdy zejdziesz i prowadzisz pojazd.',
    diagram: 'crosswalk'
  },
  {
    id: 'p4',
    titleNo: 'Lys og refleks i mørket',
    titlePl: 'Światła i odblaski po zmroku',
    captionNo: 'Hvitt lys foran, rødt lys bak og refleks gjør deg synlig på over 140 meters avstand.',
    captionPl: 'Białe światło z przodu, czerwone z tyłu i odblaski czynią Cię widocznym z ponad 140 metrów.',
    diagram: 'night'
  }
];

function RoadDiagram({ type }) {
  if (type === 'blindspot' || type === 'blindsone') {
    return (
      <svg viewBox="0 0 360 150" className="w-full h-36 rounded-xl bg-slate-800 border border-slate-700">
        <rect x="0" y="20" width="360" height="110" fill="#334155" />
        <line x1="0" y1="75" x2="360" y2="75" stroke="#94a3b8" strokeDasharray="10 8" strokeWidth="2" />
        <polygon points="150,42 295,12 295,72" fill="#f59e0b" fillOpacity="0.32" />
        <rect x="70" y="34" width="140" height="34" rx="5" fill="#e2e8f0" />
        <rect x="212" y="37" width="34" height="28" rx="4" fill="#38bdf8" />
        <text x="140" y="55" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="bold">LASTEBIL</text>
        <circle cx="235" cy="25" r="8" fill="#ef4444" />
        <text x="235" y="14" textAnchor="middle" fill="#fca5a5" fontSize="9" fontWeight="bold">BLINDSONE!</text>
        <circle cx="42" cy="52" r="8" fill="#22c55e" />
        <text x="42" y="38" textAnchor="middle" fill="#86efac" fontSize="9" fontWeight="bold">TRYGT BAK</text>
      </svg>
    );
  }
  if (type === 'crosswalk' || type === 'vikeplikt') {
    return (
      <svg viewBox="0 0 360 150" className="w-full h-36 rounded-xl bg-slate-800 border border-slate-700">
        <rect x="0" y="35" width="360" height="80" fill="#334155" />
        {[45, 62, 79, 96].map((y, idx) => (
          <rect key={idx} x="155" y={y} width="50" height="10" fill="#f8fafc" />
        ))}
        <rect x="65" y="48" width="56" height="26" rx="5" fill="#38bdf8" />
        <text x="93" y="65" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="bold">BIL</text>
        <circle cx="180" cy="126" r="8" fill="#22c55e" />
        <text x="180" y="144" textAnchor="middle" fill="#86efac" fontSize="9" fontWeight="bold">GÅ AV &amp; TRILL = FOTGJENGER</text>
      </svg>
    );
  }
  if (type === 'night' || type === 'morkekjoring') {
    return (
      <svg viewBox="0 0 360 150" className="w-full h-36 rounded-xl bg-slate-950 border border-slate-800">
        <polygon points="95,75 290,30 290,120" fill="#fef08a" fillOpacity="0.22" />
        <circle cx="85" cy="75" r="10" fill="#38bdf8" />
        <circle cx="96" cy="75" r="4" fill="#fef08a" />
        <circle cx="74" cy="75" r="4" fill="#ef4444" />
        <text x="85" y="54" textAnchor="middle" fill="#fef08a" fontSize="9" fontWeight="bold">HVITT FORAN / RØDT BAK</text>
        <text x="235" y="79" textAnchor="middle" fill="#fde047" fontSize="11" fontWeight="bold">REFLEKS: SYNLIG 140m+</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 360 150" className="w-full h-36 rounded-xl bg-emerald-950 border border-emerald-800">
      <rect x="20" y="95" width="320" height="24" rx="6" fill="#334155" />
      <circle cx="110" cy="65" r="14" fill="#10b981" />
      <path d="M96 63 Q110 46 124 63" fill="none" stroke="#fef08a" strokeWidth="4" />
      <text x="110" y="38" textAnchor="middle" fill="#a7f3d0" fontSize="10" fontWeight="bold">HJELM PÅBUDT &lt;15 ÅR</text>
      <rect x="205" y="50" width="115" height="32" rx="8" fill="#065f46" stroke="#34d399" />
      <text x="262" y="70" textAnchor="middle" fill="#ecfdf5" fontSize="10" fontWeight="bold">MAKS 1 PERSON • 20 KM/T</text>
    </svg>
  );
}

export default function App() {
  const [lang, setLang] = useState('no');
  const [role, setRole] = useState(null);
  const [studentPin, setStudentPin] = useState('');
  const [studentName, setStudentName] = useState('Lukas (12 år)');
  const [activeChildTab, setActiveChildTab] = useState('categories');
  const [selectedCatFilter, setSelectedCatFilter] = useState('all');
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(15 * 60);
  const [selectedFilmId, setSelectedFilmId] = useState('film1');
  const [showIpModal, setShowIpModal] = useState(false);

  const [childrenList, setChildrenList] = useState([
    { id: 1, name: 'Lukas (12 år)', pin: 'SOLA12', paid: true, bestScore: '20 / 22', status: 'Bestått' },
    { id: 2, name: 'Maja (13 år)', pin: 'SOLA13', paid: false, bestScore: 'Ikke startet', status: 'Venter på betaling' }
  ]);
  const [newChildName, setNewChildName] = useState('');
  const [teacherSeats, setTeacherSeats] = useState(30);
  const [ehfOrdered, setEhfOrdered] = useState(false);

  const t = UI_STRINGS[lang] || UI_STRINGS.no;
  const currentLangObj = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  const activeQuestions =
    selectedCatFilter === 'all'
      ? QUESTIONS_22
      : QUESTIONS_22.filter((q) => q.cat === selectedCatFilter);

  useEffect(() => {
    if (role !== 'child' || activeChildTab !== 'exam' || examSubmitted) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [role, activeChildTab, examSubmitted]);

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const calculateScore = () => {
    let correctCount = 0;
    activeQuestions.forEach((q) => {
      if (answers[q.id] === q.correct) correctCount += 1;
    });
    return correctCount;
  };

  const handleChildLogin = (e) => {
    e.preventDefault();
    const cleaned = studentPin.trim().toUpperCase();
    if (cleaned === 'SOLA13') {
      setStudentName('Maja (13 år)');
    } else {
      setStudentName('Lukas (12 år)');
    }
    setRole('child');
  };

  const startPracticeCategory = (catId) => {
    setSelectedCatFilter(catId);
    setCurrentQIndex(0);
    setAnswers({});
    setExamSubmitted(false);
    setSecondsLeft(15 * 60);
    setActiveChildTab('exam');
  };

  const startFullExam = () => {
    setSelectedCatFilter('all');
    setCurrentQIndex(0);
    setAnswers({});
    setExamSubmitted(false);
    setSecondsLeft(15 * 60);
    setActiveChildTab('exam');
  };

  const getCatTitle = (cat) => {
    if (lang === 'pl') return cat.titlePl;
    if (lang === 'en') return cat.titleEn;
    return cat.titleNo;
  };

  const getCatSummary = (cat) => {
    if (lang === 'pl') return cat.summaryPl;
    return cat.summaryNo;
  };

  const currentQuestion = activeQuestions[currentQIndex] || QUESTIONS_22[0];
  const score = calculateScore();
  const isPassed = selectedCatFilter === 'all' && examSubmitted && score >= 18;

  return (
    <div
      dir={currentLangObj.dir}
      onContextMenu={(e) => {
        if (role === 'child' && activeChildTab === 'exam') e.preventDefault();
      }}
      className="min-h-screen bg-slate-50 text-slate-900 flex flex-col select-none sm:select-auto"
    >
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm print:hidden">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white flex items-center justify-center shadow">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-tight text-slate-900">
                  {t.appName}
                </span>
                <span className="text-[11px] font-bold uppercase px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                  BETA
                </span>
              </div>
              <p className="text-xs text-slate-500 hidden sm:block">{t.subtitle}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
              <Globe className="w-4 h-4 text-slate-500 mx-1" />
              {LANGUAGES.map((item) => (
                <button
                  key={item.code}
                  onClick={() => setLang(item.code)}
                  className={`px-2 py-1 rounded-lg text-xs font-semibold transition ${
                    lang === item.code
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.flag} <span className="hidden md:inline">{item.label}</span>
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowIpModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200"
            >
              <Copyright className="w-3.5 h-3.5 text-emerald-700" />
              <span className="hidden sm:inline">{t.ipNoticeBtn}</span>
            </button>

            {role && (
              <button
                onClick={() => {
                  setRole(null);
                  setExamSubmitted(false);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{t.logoutSwitch}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {!role && (
        <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-10">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Sola &amp; Stavanger Pilot • © Szymon Sulik</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              {t.selectRoleTitle}
            </h1>
            <p className="text-slate-600 text-base">{t.selectRoleDesc}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl border-2 border-emerald-200 shadow-lg p-6 flex flex-col justify-between hover:border-emerald-500 transition">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
                  <GraduationCap className="w-7 h-7" />
                </div>
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 mb-2">
                  12–15 ÅR • REKLAMEFRI
                </span>
                <h2 className="text-xl font-bold text-slate-900 mb-2">{t.roleChildTitle}</h2>
                <p className="text-sm text-slate-600 mb-5">{t.roleChildDesc}</p>

                <form onSubmit={handleChildLogin} className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.pinLabel}
                    </label>
                    <div className="relative">
                      <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        maxLength={6}
                        value={studentPin}
                        onChange={(e) => setStudentPin(e.target.value)}
                        placeholder="SOLA12"
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 font-mono uppercase tracking-widest text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStudentPin('SOLA12')}
                    className="text-xs font-semibold text-emerald-700 hover:underline"
                  >
                    {t.fillDemoPin}
                  </button>
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow transition flex items-center justify-center gap-2"
                  >
                    <span>{t.loginChildBtn}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </div>

            <div className="bg-white rounded-2xl border-2 border-orange-200 shadow-lg p-6 flex flex-col justify-between hover:border-orange-500 transition">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center mb-4">
                  <HeartHandshake className="w-7 h-7" />
                </div>
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-orange-50 text-orange-700 border border-orange-200 mb-2">
                  FORESATTE • VIPPS &amp; KORT
                </span>
                <h2 className="text-xl font-bold text-slate-900 mb-2">{t.roleParentTitle}</h2>
                <p className="text-sm text-slate-600 mb-6">{t.roleParentDesc}</p>
              </div>

              <div className="space-y-2.5">
                <button
                  onClick={() => setRole('parent')}
                  className="w-full py-3 rounded-xl bg-[#ff5b24] hover:bg-[#e54d19] text-white font-bold text-sm shadow transition flex items-center justify-center gap-2"
                >
                  <span>{t.loginParentVipps}</span>
                </button>
                <button
                  onClick={() => setRole('parent')}
                  className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm transition"
                >
                  {t.loginParentEmail}
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl border-2 border-indigo-200 shadow-lg p-6 flex flex-col justify-between hover:border-indigo-500 transition">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center mb-4">
                  <Building2 className="w-7 h-7" />
                </div>
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 mb-2">
                  SKOLE &amp; KOMMUNE • FEIDE / EHF
                </span>
                <h2 className="text-xl font-bold text-slate-900 mb-2">{t.roleTeacherTitle}</h2>
                <p className="text-sm text-slate-600 mb-6">{t.roleTeacherDesc}</p>
              </div>

              <div className="space-y-2.5">
                <button
                  onClick={() => setRole('teacher')}
                  className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow transition flex items-center justify-center gap-2"
                >
                  <span>{t.loginTeacherFeide}</span>
                </button>
                <button
                  onClick={() => setRole('teacher')}
                  className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm transition"
                >
                  {t.loginTeacherEmail}
                </button>
              </div>
            </div>
          </div>
        </main>
      )}

      {role === 'child' && (
        <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-6">
          <div className="bg-gradient-to-r from-emerald-700 to-teal-700 text-white rounded-2xl p-5 mb-6 flex flex-wrap items-center justify-between gap-4 shadow print:hidden">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white/15 px-2.5 py-1 rounded-full mb-1.5">
                <Lock className="w-3.5 h-3.5" />
                <span>{t.adFreeBadge}</span>
              </div>
              <h2 className="text-xl font-bold">
                {lang === 'pl' ? `Witaj, ${studentName}!` : `Hei, ${studentName}!`}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveChildTab('categories')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                  activeChildTab === 'categories'
                    ? 'bg-white text-emerald-900 shadow'
                    : 'bg-white/15 hover:bg-white/25 text-white'
                }`}
              >
                {t.tabCategories}
              </button>
              <button
                onClick={startFullExam}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                  activeChildTab === 'exam'
                    ? 'bg-white text-emerald-900 shadow'
                    : 'bg-white/15 hover:bg-white/25 text-white'
                }`}
              >
                {t.tabExam}
              </button>
              <button
                onClick={() => setActiveChildTab('media')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                  activeChildTab === 'media'
                    ? 'bg-white text-emerald-900 shadow'
                    : 'bg-white/15 hover:bg-white/25 text-white'
                }`}
              >
                {t.tabMedia}
              </button>
              <button
                onClick={() => setActiveChildTab('certificate')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                  activeChildTab === 'certificate'
                    ? 'bg-white text-emerald-900 shadow'
                    : 'bg-white/15 hover:bg-white/25 text-white'
                }`}
              >
                {t.tabCertificate}
              </button>
            </div>
          </div>

          {activeChildTab === 'categories' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {lang === 'pl'
                      ? 'Wybierz kategorię do nauki lub uruchom pełny egzamin (22 pytania)'
                      : 'Velg en kategori å øve på eller start hele eksamenen (22 spørsmål)'}
                  </h3>
                  <p className="text-sm text-slate-600">
                    {lang === 'pl'
                      ? 'Każde pytanie posiada 3 możliwe odpowiedzi (A, B, C) i natychmiastowe wyjaśnienie.'
                      : 'Hvert spørsmål har 3 svaralternativer (A, B, C) med umiddelbar forklaring.'}
                  </p>
                </div>
                <button
                  onClick={startFullExam}
                  className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow transition"
                >
                  {t.startExamBtn}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {CATEGORIES.map((cat) => {
                  const qCount = QUESTIONS_22.filter((q) => q.cat === cat.id).length;
                  return (
                    <div
                      key={cat.id}
                      className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition"
                    >
                      <div>
                        <div className={`h-2 bg-gradient-to-r ${cat.color}`} />
                        <div className="p-5">
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span
                              className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${cat.badgeBg}`}
                            >
                              {qCount} {lang === 'pl' ? 'pytań' : 'spørsmål'}
                            </span>
                          </div>
                          <h4 className="text-lg font-bold text-slate-900 mb-2">
                            {getCatTitle(cat)}
                          </h4>
                          <p className="text-sm text-slate-600 mb-4">{getCatSummary(cat)}</p>
                          <RoadDiagram type={cat.id} />
                        </div>
                      </div>
                      <div className="px-5 pb-5">
                        <button
                          onClick={() => startPracticeCategory(cat.id)}
                          className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition flex items-center justify-center gap-1.5"
                        >
                          <BookOpen className="w-4 h-4" />
                          <span>{t.practiceCatBtn}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeChildTab === 'exam' && (
            <div className="max-w-3xl mx-auto space-y-5">
              <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3 shadow-sm">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800">
                    {lang === 'pl'
                      ? `Pytanie ${currentQIndex + 1} z ${activeQuestions.length}`
                      : `Spørsmål ${currentQIndex + 1} av ${activeQuestions.length}`}
                  </span>
                  {selectedCatFilter !== 'all' && (
                    <button
                      onClick={startFullExam}
                      className="text-xs font-semibold text-indigo-600 hover:underline"
                    >
                      {lang === 'pl' ? 'Przełącz na wszystkie 22 pytania' : 'Bytt til alle 22 spørsmål'}
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2 text-sm font-mono font-bold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-xl">
                  <Clock className="w-4 h-4 text-emerald-700" />
                  <span>{formatTime(secondsLeft)}</span>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-3 flex flex-wrap gap-1.5">
                {activeQuestions.map((q, idx) => {
                  const answered = answers[q.id] !== undefined;
                  const isCorrect = answers[q.id] === q.correct;
                  let pillClass = 'bg-slate-100 text-slate-600';
                  if (examSubmitted) {
                    pillClass = isCorrect
                      ? 'bg-emerald-600 text-white'
                      : 'bg-rose-600 text-white';
                  } else if (idx === currentQIndex) {
                    pillClass = 'bg-slate-900 text-white ring-2 ring-emerald-400';
                  } else if (answered) {
                    pillClass = 'bg-emerald-100 text-emerald-900 font-bold';
                  }
                  return (
                    <button
                      key={q.id}
                      onClick={() => setCurrentQIndex(idx)}
                      className={`w-8 h-8 rounded-lg text-xs font-semibold transition ${pillClass}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              {examSubmitted && (
                <div
                  className={`rounded-2xl p-6 border-2 shadow ${
                    score >= Math.ceil(activeQuestions.length * 0.8)
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                      : 'bg-amber-50 border-amber-400 text-amber-950'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-extrabold mb-1">
                        {score >= Math.ceil(activeQuestions.length * 0.8)
                          ? t.passedTitle
                          : t.failedTitle}
                      </h3>
                      <p className="text-sm font-semibold">
                        {lang === 'pl'
                          ? `Twój wynik: ${score} / ${activeQuestions.length} poprawnych odpowiedzi`
                          : `Ditt resultat: ${score} / ${activeQuestions.length} riktige svar`}{' '}
                        • {t.passRequirement}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={startFullExam}
                        className="px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-800 text-xs font-bold flex items-center gap-1.5"
                      >
                        <RotateCcw className="w-4 h-4" />
                        <span>{lang === 'pl' ? 'Spróbuj ponownie' : 'Prøv på nytt'}</span>
                      </button>
                      <button
                        onClick={() => setActiveChildTab('certificate')}
                        className="px-4 py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5"
                      >
                        <Award className="w-4 h-4" />
                        <span>{t.tabCertificate}</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5 relative overflow-hidden">
                <div className="pointer-events-none absolute top-2 right-3 text-[10px] font-mono text-slate-300">
                  © Szymon Sulik • ID:{studentPin || 'SOLA12'}
                </div>

                <RoadDiagram type={currentQuestion.cat} />

                <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                  {lang === 'pl' ? currentQuestion.qPl : currentQuestion.qNo}
                </h3>

                <div className="space-y-3">
                  {(lang === 'pl' ? currentQuestion.optsPl : currentQuestion.optsNo).map(
                    (optText, optIdx) => {
                      const letter = ['A', 'B', 'C'][optIdx];
                      const isSelected = answers[currentQuestion.id] === optIdx;
                      const showFeedback = isSelected || examSubmitted;
                      const isRightOption = optIdx === currentQuestion.correct;

                      let btnStyle =
                        'border-slate-200 hover:border-emerald-400 bg-white text-slate-800';
                      if (showFeedback && isRightOption) {
                        btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                      } else if (isSelected && !isRightOption) {
                        btnStyle = 'border-rose-500 bg-rose-50 text-rose-950';
                      }

                      return (
                        <button
                          key={optIdx}
                          onClick={() => {
                            if (!examSubmitted) {
                              setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optIdx }));
                            }
                          }}
                          className={`w-full text-left p-4 rounded-xl border-2 transition flex items-start gap-3 ${btnStyle}`}
                        >
                          <span className="w-7 h-7 rounded-lg bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                            {letter}
                          </span>
                          <span className="flex-1 text-sm sm:text-base">{optText}</span>
                          {showFeedback && isRightOption && (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                          )}
                          {isSelected && !isRightOption && (
                            <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                          )}
                        </button>
                      );
                    }
                  )}
                </div>

                {answers[currentQuestion.id] !== undefined && (
                  <div className="p-4 rounded-xl bg-slate-100 border border-slate-200 text-sm text-slate-800">
                    <span className="font-bold text-emerald-800 block mb-1">
                      {lang === 'pl' ? 'Wyjaśnienie przepisów:' : 'Forklaring:'}
                    </span>
                    {lang === 'pl' ? currentQuestion.expPl : currentQuestion.expNo}
                  </div>
                )}

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                  <button
                    disabled={currentQIndex === 0}
                    onClick={() => setCurrentQIndex((i) => Math.max(0, i - 1))}
                    className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-800 text-xs font-bold flex items-center gap-1"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>{t.prevBtn}</span>
                  </button>

                  {currentQIndex < activeQuestions.length - 1 ? (
                    <button
                      onClick={() =>
                        setCurrentQIndex((i) => Math.min(activeQuestions.length - 1, i + 1))
                      }
                      className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1"
                    >
                      <span>{t.nextBtn}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      onClick={() => setExamSubmitted(true)}
                      className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow"
                    >
                      {t.finishExamBtn}
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeChildTab === 'media' && (
            <div className="space-y-8">
              <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <Video className="w-5 h-5 text-emerald-700" />
                  <h3 className="text-xl font-bold text-slate-900">
                    {lang === 'pl'
                      ? 'Filmy pilotażowe (Sola & Stavanger)'
                      : 'Pilotfilmer for opplæring (Sola & Stavanger)'}
                  </h3>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="space-y-2.5">
                    {PILOT_FILMS.map((film) => (
                      <button
                        key={film.id}
                        onClick={() => setSelectedFilmId(film.id)}
                        className={`w-full text-left p-3.5 rounded-xl border transition ${
                          selectedFilmId === film.id
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                            : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-800'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-bold text-emerald-700 mb-1">
                          <span>{film.location}</span>
                          <span>{film.duration}</span>
                        </div>
                        <div className="font-bold text-sm">
                          {lang === 'pl' ? film.titlePl : film.titleNo}
                        </div>
                      </button>
                    ))}
                  </div>

                  {(() => {
                    const activeFilm =
                      PILOT_FILMS.find((f) => f.id === selectedFilmId) || PILOT_FILMS[0];
                    return (
                      <div className="lg:col-span-2 bg-slate-900 text-white rounded-2xl p-6 flex flex-col justify-between">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-300 font-semibold mb-2">
                            <span>📍 {activeFilm.location}</span>
                            <span>⏱ {activeFilm.duration} • 1080p Reklamefri MP4</span>
                          </div>
                          <h4 className="text-xl font-bold mb-2">
                            {lang === 'pl' ? activeFilm.titlePl : activeFilm.titleNo}
                          </h4>
                          <p className="text-sm text-slate-300 mb-5">
                            {lang === 'pl' ? activeFilm.descPl : activeFilm.descNo}
                          </p>

                          <div className="space-y-2.5">
                            {activeFilm.shots.map((shot, idx) => (
                              <div
                                key={idx}
                                className="p-3 rounded-xl bg-white/10 border border-white/10 flex items-start gap-3"
                              >
                                <span className="font-mono text-xs font-bold text-emerald-300 shrink-0 mt-0.5">
                                  {shot.time}
                                </span>
                                <span className="text-xs sm:text-sm text-slate-100">
                                  {lang === 'pl' ? shot.textPl : shot.textNo}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </section>

              <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <Camera className="w-5 h-5 text-emerald-700" />
                  <h3 className="text-xl font-bold text-slate-900">
                    {lang === 'pl'
                      ? 'Karty sytuacyjne i wizualizacje drogowe'
                      : 'Situasjonskort og trafikkillustrasjoner'}
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {PHOTO_CARDS.map((card) => (
                    <div
                      key={card.id}
                      className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-3"
                    >
                      <RoadDiagram type={card.diagram} />
                      <h4 className="font-bold text-base text-slate-900">
                        {lang === 'pl' ? card.titlePl : card.titleNo}
                      </h4>
                      <p className="text-sm text-slate-600">
                        {lang === 'pl' ? card.captionPl : card.captionNo}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {activeChildTab === 'certificate' && (
            <div className="max-w-3xl mx-auto space-y-4">
              <div className="flex justify-end print:hidden">
                <button
                  onClick={() => window.print()}
                  className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-2 shadow"
                >
                  <Printer className="w-4 h-4" />
                  <span>{t.printCertBtn}</span>
                </button>
              </div>

              <div className="bg-white border-8 border-double border-emerald-700 rounded-3xl p-8 sm:p-12 shadow-xl text-center relative">
                <div className="w-16 h-16 rounded-2xl bg-emerald-700 text-white flex items-center justify-center mx-auto mb-4">
                  <Award className="w-10 h-10" />
                </div>
                <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 mb-1">
                  TryggPåHjul 12+ • Sola &amp; Stavanger Pilotprosjekt
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                  KOMPETANSEBEVIS / CERTYFIKAT
                </h2>
                <p className="text-sm text-slate-600 mb-2">
                  Dette bekrefter at / Niniejszym potwierdza się, że:
                </p>
                <div className="text-2xl font-extrabold text-emerald-900 border-b-2 border-slate-300 inline-block px-8 pb-1 mb-5">
                  {studentName}
                </div>
                <p className="text-sm text-slate-700 max-w-xl mx-auto mb-6">
                  har gjennomført og bestått teoretisk opplæring i trygg bruk av sykkel og
                  elsparkesykkel (trafikkregler, vikeplikt, blindsone, sikkerhet og mørkekjøring).
                </p>

                <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto text-xs text-slate-600 border-t border-slate-200 pt-5">
                  <div>
                    <span className="block font-bold text-slate-900">Dato</span>
                    <span>04.12.2026</span>
                  </div>
                  <div>
                    <span className="block font-bold text-slate-900">Resultat</span>
                    <span>{isPassed ? `${score} / 22 (Bestått)` : '20 / 22 (Demo)'}</span>
                  </div>
                  <div>
                    <span className="block font-bold text-slate-900">Verifiserings-ID</span>
                    <span className="font-mono">TPH-2026-SOLA</span>
                  </div>
                </div>

                <p className="text-[10px] text-slate-400 mt-6">
                  Konsept &amp; Opphavsrett © 2026 Szymon Sulik, Sola kommune.
                </p>
              </div>
            </div>
          )}
        </main>
      )}

      {role === 'parent' && (
        <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-2xl font-extrabold text-slate-900 mb-1">
              {lang === 'pl' ? 'Panel Rodzica / Opiekuna' : 'Foreldre- og foresattpanel'}
            </h2>
            <p className="text-sm text-slate-600 mb-6">
              {lang === 'pl'
                ? 'Zarządzaj profilami dzieci, opłać dostęp przez Vipps/kartę i pobierz certyfikat po zdanym teście.'
                : 'Administrer barneprofiler, betal for tilgang med Vipps/kort og last ned kompetansebevis.'}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              <input
                type="text"
                value={newChildName}
                onChange={(e) => setNewChildName(e.target.value)}
                placeholder={
                  lang === 'pl' ? 'Imię lub pseudonim dziecka (np. Emil 12 lat)' : 'Fornavn eller kallenavn (f.eks. Emil 12 år)'
                }
                className="flex-1 min-w-[220px] px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
              <button
                onClick={() => {
                  if (!newChildName.trim()) return;
                  const randomPin = 'SL' + Math.floor(1000 + Math.random() * 9000);
                  setChildrenList((prev) => [
                    ...prev,
                    {
                      id: Date.now(),
                      name: newChildName.trim(),
                      pin: randomPin,
                      paid: false,
                      bestScore: 'Ikke startet',
                      status: 'Venter på betaling'
                    }
                  ]);
                  setNewChildName('');
                }}
                className="px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>{lang === 'pl' ? 'Dodaj profil dziecka' : 'Legg til barneprofil'}</span>
              </button>
            </div>

            <div className="space-y-3">
              {childrenList.map((child) => (
                <div
                  key={child.id}
                  className="p-4 rounded-2xl border border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-4"
                >
                  <div>
                    <div className="font-bold text-slate-900">{child.name}</div>
                    <div className="text-xs text-slate-600">
                      PIN: <span className="font-mono font-bold text-slate-900">{child.pin}</span> •{' '}
                      {child.bestScore}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {child.paid ? (
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                        ✓ {lang === 'pl' ? 'Opłacono (Vipps)' : 'Betalt (Vipps)'}
                      </span>
                    ) : (
                      <button
                        onClick={() =>
                          setChildrenList((prev) =>
                            prev.map((c) =>
                              c.id === child.id ? { ...c, paid: true, status: 'Klar til prøve' } : c
                            )
                          )
                        }
                        className="px-3.5 py-2 rounded-xl bg-[#ff5b24] hover:bg-[#e54d19] text-white text-xs font-bold flex items-center gap-1.5"
                      >
                        <CreditCard className="w-3.5 h-3.5" />
                        <span>
                          {lang === 'pl' ? 'Odblokuj test (79 NOK • Vipps)' : 'Lås opp prøve (79 NOK • Vipps)'}
                        </span>
                      </button>
                    )}

                    <button
                      onClick={() => {
                        setStudentName(child.name);
                        setStudentPin(child.pin);
                        setRole('child');
                      }}
                      className="px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs font-bold text-slate-800 hover:bg-slate-100"
                    >
                      {lang === 'pl' ? 'Otwórz widok dziecka' : 'Åpne elevvisning'}
                    </button>

                    <button
                      onClick={() =>
                        setChildrenList((prev) => prev.filter((c) => c.id !== child.id))
                      }
                      title="Slett profil (GDPR)"
                      className="p-2 rounded-xl text-rose-600 hover:bg-rose-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800">
                Foreldrefordel (Vises kun for foresatte – aldri i barnesonen)
              </span>
              <h3 className="text-base font-bold text-slate-900">
                20 % rabatt på godkjent sykkel- og elsparkesykkelhjelm ved bestått prøve
              </h3>
              <p className="text-xs text-slate-600">
                Samarbeidspartner-plassering i tråd med norsk markedsføringslov.
              </p>
            </div>
            <span className="px-3 py-1.5 rounded-xl bg-white border border-amber-300 text-xs font-bold text-amber-900">
              Partnerkode: TRYGG20
            </span>
          </div>
        </main>
      )}

      {role === 'teacher' && (
        <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-indigo-700 uppercase">
                    Klasse 6B • Sola Skole (24 elever)
                  </span>
                  <h2 className="text-xl font-extrabold text-slate-900">
                    {lang === 'pl'
                      ? 'Analiza klasy: Z czym uczniowie sobie nie radzą (Top 3)'
                      : 'Klasseanalyse: Hva elevene strever mest med (Topp 3)'}
                  </h2>
                </div>
                <BarChart3 className="w-6 h-6 text-indigo-600" />
              </div>

              <div className="space-y-3">
                {[
                  {
                    topic: 'Vikeplikt på gangfelt (gå av og trille vs. kjøre)',
                    pct: 64,
                    bar: 'w-[64%] bg-rose-500'
                  },
                  {
                    topic: 'Blindsone på høyre side av lastebil i kryss',
                    pct: 48,
                    bar: 'w-[48%] bg-amber-500'
                  },
                  {
                    topic: 'Gangfart (6 km/t) ved passering på fortau',
                    pct: 31,
                    bar: 'w-[31%] bg-sky-500'
                  }
                ].map((item, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="flex justify-between text-xs font-bold mb-1.5">
                      <span className="text-slate-800">{item.topic}</span>
                      <span className="text-rose-700">{item.pct} % feil</span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${item.bar}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900 mb-2">
                  {lang === 'pl' ? 'Pakiet grupowy dla szkoły' : 'Gruppepakke for skole / klasse'}
                </h3>
                <p className="text-xs text-slate-600 mb-4">
                  {lang === 'pl'
                    ? 'Wykup dostęp dla całej klasy lub rocznika (faktura EHF dla gminy lub karta).'
                    : 'Bestill elevkoder til hel klasse eller trinn (EHF-faktura til kommune eller kort).'}
                </p>

                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {lang === 'pl' ? 'Liczba miejsc dla uczniów:' : 'Antall elevplasser:'}
                </label>
                <select
                  value={teacherSeats}
                  onChange={(e) => setTeacherSeats(Number(e.target.value))}
                  className="w-full p-2.5 rounded-xl border border-slate-300 text-sm font-semibold mb-4"
                >
                  <option value={15}>15 elever – 750 NOK</option>
                  <option value={30}>30 elever (1 klasse) – 1 290 NOK</option>
                  <option value={90}>90 elever (helt trinn) – 3 200 NOK</option>
                </select>
              </div>

              {ehfOrdered ? (
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-300 text-xs font-semibold text-emerald-900">
                  ✓ Bestilling mottatt for {teacherSeats} elevplasser! EHF-faktura sendes til
                  skolens org.nr.
                </div>
              ) : (
                <button
                  onClick={() => setEhfOrdered(true)}
                  className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow"
                >
                  {lang === 'pl'
                    ? `Zamów pakiet (${teacherSeats} uczniów) • Faktura EHF`
                    : `Bestill pakke (${teacherSeats} elever) • EHF-faktura`}
                </button>
              )}
            </div>
          </div>
        </main>
      )}

      {showIpModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Copyright className="w-5 h-5 text-emerald-700" />
                <h3 className="text-lg font-extrabold text-slate-900">
                  Opphavsrett &amp; Patentbeskyttelse (IP)
                </h3>
              </div>
              <button
                onClick={() => setShowIpModal(false)}
                className="text-slate-400 hover:text-slate-700 font-bold"
              >
                ✕
              </button>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              Konsept, pedagogisk struktur, spørsmålsbank, illustrasjoner og programvarekode for{' '}
              <strong>TryggPåHjul 12+ (Sykkel- og elsparkesykkelsertifikat)</strong> er utviklet av{' '}
              <strong>Szymon Sulik (Sola kommune, Rogaland)</strong> og beskyttet etter norsk
              åndsverklov.
            </p>
            <ul className="text-xs text-slate-600 space-y-1.5 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              <li>• Dynamisk vannmerking og unik verifiserings-ID på hvert kompetansebevis.</li>
              <li>• Kopibeskyttelse på eksamensdatabase og pilotmateriell i betaversjon.</li>
              <li>• Uautorisert kopiering eller videresalg uten skriftlig avtale er forbudt.</li>
            </ul>
            <button
              onClick={() => setShowIpModal(false)}
              className="w-full py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold"
            >
              Lukk
            </button>
          </div>
        </div>
      )}

      <footer className="border-t border-slate-200 bg-white py-4 px-4 text-center text-xs text-slate-500 print:hidden">
        © 2026 <strong>Szymon Sulik</strong> (Sola kommune, Rogaland) • TryggPåHjul 12+ Beta • Alle
        rettigheter forbeholdt.
      </footer>
    </div>
  );
}
