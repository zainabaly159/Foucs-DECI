import { Injectable, inject, computed } from '@angular/core';
import { StoreStateService, AppLanguage } from './store-state';

export interface Translations {
  // Navigation & General
  dashboard: string;
  tasks: string;
  focus: string;
  store: string;
  community: string;
  ai: string;
  profile: string;
  settings: string;
  support: string;
  streak: string;
  points: string;
  rank: string;
  signOut: string;
  loggedInAs: string;

  // Dashboard
  welcomeBack: string;
  heroTitle: string;
  heroSubtitle: string;
  addNewTask: string;
  quickFocus: string;
  focusPoints: string;
  focusTime: string;
  hours: string;
  tasksDone: string;
  todaysMissions: string;
  startFocus: string;
  completed: string;
  aiAlly: string;
  chatWithAi: string;
  virtualRewards: string;
  exploreRewards: string;

  // Focus Mode
  focusSanctuary: string;
  deepFocusSession: string;
  reward: string;
  focusing: string;
  paused: string;
  ready: string;
  startSession: string;
  resumeFocus: string;
  pause: string;
  resetTimer: string;
  finishTask: string;
  ambientSoundscapes: string;
  mute: string;
  unmute: string;
  stopAllAudio: string;
  sessionCompleted: string;
  pointsAwarded: string;
  backToDashboard: string;

  // Store
  rewardsStore: string;
  allRewards: string;
  appThemes: string;
  scholarBadges: string;
  studyPasses: string;
  customPerks: string;
  createCustomReward: string;
  redeemNow: string;
  claimed: string;

  // Community
  communityForum: string;
  studentLounge: string;
  newDiscussionPost: string;
  publishPost: string;
  newPost: string;
  replies: string;
  reply: string;
  likes: string;
  activeBuddies: string;

  // AI Assistant
  aiCoachTitle: string;
  aiStudyCoach: string;
  clearChat: string;
  prompts: string;
  send: string;
  copy: string;
  thinking: string;

  // Profile & Support
  editProfile: string;
  saveProfile: string;
  pointsEarned: string;
  hoursFocused: string;
  completedTasks: string;
  supportAndHelp: string;
  frequentlyAskedQuestions: string;

  // Store
  virtualRewardsStore: string;
  pointsBalance: string;
  saveReward: string;

  // Settings
  appSettings: string;
  themePalette: string;
  appLanguage: string;
  resetData: string;

  // Auth
  signIn: string;
  register: string;
  createAccount: string;
  fullName: string;
  email: string;
  password: string;
  demoMode: string;

  // Task Form
  createTask: string;
  taskTitle: string;
  subjectCategory: string;
  targetDuration: string;
  difficultyLevel: string;
  easy: string;
  medium: string;
  hard: string;
  saveTask: string;
  cancel: string;
}

const en: Translations = {
  dashboard: 'Dashboard',
  tasks: 'Tasks & Planning',
  focus: 'Focus Mode',
  store: 'Virtual Store',
  community: 'Community Forum',
  ai: 'AI Study Assistant',
  profile: 'Profile & Stats',
  settings: 'Settings',
  support: 'Support & FAQs',
  streak: 'Day Streak',
  points: 'Pts',
  rank: 'Rank',
  signOut: 'Sign Out',
  loggedInAs: 'Logged in as',

  welcomeBack: 'Welcome back',
  heroTitle: 'Ready for a calm, deeply focused study session?',
  heroSubtitle: 'Eliminate distractions with ambient soundscapes, complete study tasks, and earn points for virtual rewards.',
  addNewTask: 'Add New Study Task',
  quickFocus: 'Quick 25m Focus',
  focusPoints: 'Focus Points',
  focusTime: 'Focus Time',
  hours: 'Hours',
  tasksDone: 'Tasks Done',
  todaysMissions: "Today's Study Missions",
  startFocus: 'Start Focus',
  completed: 'Completed',
  aiAlly: 'AI Study Ally',
  chatWithAi: 'Chat with AI Ally',
  virtualRewards: 'Virtual Rewards',
  exploreRewards: 'Explore Store Rewards',

  focusSanctuary: 'Focus Sanctuary',
  deepFocusSession: 'Deep Focus Session',
  reward: 'Reward',
  focusing: 'Focusing...',
  paused: 'Paused',
  ready: 'Ready',
  startSession: 'Start Focus Session',
  resumeFocus: 'Resume Focus',
  pause: 'Pause',
  resetTimer: 'Reset Timer',
  finishTask: 'Finish Task',
  ambientSoundscapes: 'Ambient Soundscapes',
  mute: 'Mute',
  unmute: 'Unmute',
  stopAllAudio: 'Stop All Audio Tracks',
  sessionCompleted: 'Focus Session Completed! 🎉',
  pointsAwarded: 'Points Awarded',
  backToDashboard: 'Back to Dashboard',

  rewardsStore: 'Virtual Rewards Store',
  virtualRewardsStore: 'Virtual Rewards Store',
  pointsBalance: 'Points Balance',
  saveReward: 'Save Reward',
  allRewards: 'All Rewards',
  appThemes: 'App Themes',
  scholarBadges: 'Scholar Badges',
  studyPasses: 'Study Passes',
  customPerks: 'Custom Perks',
  createCustomReward: 'Create Custom Reward',
  redeemNow: 'Redeem Now',
  claimed: 'Claimed',

  communityForum: 'Community Study Forum',
  studentLounge: 'Student Lounge',
  newDiscussionPost: 'New Discussion Post',
  publishPost: 'Publish Post',
  newPost: 'New Discussion Post',
  replies: 'Replies',
  reply: 'Reply',
  likes: 'Likes',
  activeBuddies: 'Active Study Buddies',

  aiCoachTitle: 'FocusSpace AI Study Coach',
  aiStudyCoach: 'FocusSpace AI Study Coach',
  clearChat: 'Clear Chat',
  prompts: 'Prompts:',
  send: 'Send',
  copy: 'Copy',
  thinking: 'FocusSpace AI is thinking & crafting response...',

  editProfile: 'Edit Profile',
  saveProfile: 'Save Profile',
  pointsEarned: 'Points Earned',
  hoursFocused: 'Hours Focused',
  completedTasks: 'Completed Tasks',
  supportAndHelp: 'FocusSpace App Support',
  frequentlyAskedQuestions: 'Frequently Asked Questions',

  appSettings: 'App Settings & Preferences',
  themePalette: 'App Color Theme Palette',
  appLanguage: 'App Language',
  resetData: 'Reset Local App Data',

  signIn: 'Sign In',
  register: 'Create Account',
  createAccount: 'Create Account',
  fullName: 'Full Name',
  email: 'Email Address',
  password: 'Password',
  demoMode: 'Enter as Student (Demo Mode)',

  createTask: 'Create New Study Task',
  taskTitle: 'Task Title',
  subjectCategory: 'Subject Category',
  targetDuration: 'Target Duration (Minutes)',
  difficultyLevel: 'Difficulty Level',
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Hard',
  saveTask: 'Save Task',
  cancel: 'Cancel',
};

const ar: Translations = {
  dashboard: 'لوحة التحكم',
  tasks: 'المهام والتخطيط',
  focus: 'وضع التركيز',
  store: 'المتجر الافتراضي',
  community: 'منتدى المجتمع',
  ai: 'المساعد الذكي',
  profile: 'الملف الشخصي والإحصائيات',
  settings: 'الإعدادات',
  support: 'الدعم والأسئلة الشائعة',
  streak: 'أيام متتالية',
  points: 'نقاط',
  rank: 'الرتبة',
  signOut: 'تسجيل الخروج',
  loggedInAs: 'مسجل الدخول كـ',

  welcomeBack: 'مرحباً بعودتك',
  heroTitle: 'هل أنت مستعد لجلسة دراسة هادئة ومركزة؟',
  heroSubtitle: 'تخلص من المشتتات مع أصوات الخلفية المحيطية، وأكمل مهامك الدراسية، واكسب النقاط للمكافآت الافتراضية.',
  addNewTask: 'إضافة مهمة دراسية جديدة',
  quickFocus: 'تركيز سريع 25 دقيقة',
  focusPoints: 'نقاط التركيز',
  focusTime: 'وقت التركيز',
  hours: 'ساعات',
  tasksDone: 'المهام المكتملة',
  todaysMissions: 'مهام الدراسة اليومية',
  startFocus: 'ابدأ التركيز',
  completed: 'مكتملة',
  aiAlly: 'مساعد الدراسة الذكي',
  chatWithAi: 'تحدث مع المساعد الذكي',
  virtualRewards: 'المكافآت الافتراضية',
  exploreRewards: 'استكشف مكافآت المتجر',

  focusSanctuary: 'ملاذ التركيز',
  deepFocusSession: 'جلسة تركيز عميق',
  reward: 'مكافأة',
  focusing: 'جاري التركيز...',
  paused: 'متوقف مؤقتاً',
  ready: 'جاهز',
  startSession: 'ابدأ جلسة التركيز',
  resumeFocus: 'استئناف التركيز',
  pause: 'إيقاف مؤقت',
  resetTimer: 'إعادة ضبط المؤقت',
  finishTask: 'إنهاء المهمة',
  ambientSoundscapes: 'الأصوات المحيطية',
  mute: 'كتم الصوت',
  unmute: 'تشغيل الصوت',
  stopAllAudio: 'إيقاف جميع الأصوات',
  sessionCompleted: 'تمت جلسة التركيز بنجاح! 🎉',
  pointsAwarded: 'النقاط الممنوحة',
  backToDashboard: 'العودة للوحة التحكم',

  rewardsStore: 'متجر المكافآت الافتراضي',
  virtualRewardsStore: 'متجر المكافآت الافتراضي',
  pointsBalance: 'رصيد النقاط',
  saveReward: 'حفظ المكافأة',
  allRewards: 'كل المكافآت',
  appThemes: 'سمات التطبيق',
  scholarBadges: 'شارات الباحث',
  studyPasses: 'بطاقات الدراسة',
  customPerks: 'مكافآت مخصصة',
  createCustomReward: 'إنشاء مكافأة مخصصة',
  redeemNow: 'استبدل الآن',
  claimed: 'تم الحصول عليها',

  communityForum: 'منتدى الدراسة المجتمعي',
  studentLounge: 'ركن الطلاب',
  newDiscussionPost: 'منشور مناقشة جديد',
  publishPost: 'نشر المنشور',
  newPost: 'منشور مناقشة جديد',
  replies: 'ردود',
  reply: 'رد',
  likes: 'إعجابات',
  activeBuddies: 'زملاء الدراسة النشطون',

  aiCoachTitle: 'مدرب الدراسة الذكي',
  aiStudyCoach: 'مدرب الدراسة الذكي',
  clearChat: 'مسح المحادثة',
  prompts: 'المطالبات:',
  send: 'إرسال',
  copy: 'نسخ',
  thinking: 'المساعد الذكي يفكر ويصيغ الإجابة...',

  editProfile: 'تعديل الملف الشخصي',
  saveProfile: 'حفظ الملف الشخصي',
  pointsEarned: 'النقاط المكتسبة',
  hoursFocused: 'ساعات التركيز',
  completedTasks: 'المهام المكتملة',
  supportAndHelp: 'دعم تطبيق FocusSpace',
  frequentlyAskedQuestions: 'الأسئلة الشائعة',

  appSettings: 'إعدادات التطبيق والتفضيلات',
  themePalette: 'سمة ألوان التطبيق',
  appLanguage: 'لغة التطبيق',
  resetData: 'إعادة ضبط بيانات التطبيق المحلية',

  signIn: 'تسجيل الدخول',
  register: 'إنشاء حساب',
  createAccount: 'إنشاء حساب',
  fullName: 'الاسم الكامل',
  email: 'البريد الإلكتروني',
  password: 'كلمة المرور',
  demoMode: 'الدخول كطالب (وضع تجريبي)',

  createTask: 'إنشاء مهمة دراسية جديدة',
  taskTitle: 'عنوان المهمة',
  subjectCategory: 'تصنيف المادة',
  targetDuration: 'المدة المستهدفة (بالدقائق)',
  difficultyLevel: 'مستوى الصعوبة',
  easy: 'سهل',
  medium: 'متوسط',
  hard: 'صعب',
  saveTask: 'حفظ المهمة',
  cancel: 'إلغاء',
};

const translationsMap: Record<AppLanguage, Translations> = {
  en,
  ar,
  es: { ...en },
  fr: { ...en },
  de: { ...en },
  ja: { ...en },
  pt: { ...en },
  zh: { ...en },
};

@Injectable({
  providedIn: 'root',
})
export class I18nService {
  private store = inject(StoreStateService);

  readonly currentLang = computed(() => this.store.currentLanguage());
  readonly isRtl = computed(() => this.currentLang() === 'ar');

  readonly t = computed<Translations>(() => {
    const lang = this.currentLang();
    return translationsMap[lang] || en;
  });
}
