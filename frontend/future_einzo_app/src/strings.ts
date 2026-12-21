/** Every user-visible string of the offline app, in English and Bangla.
 *
 * `bn` is typed as `Strings` (the shape of `en`), so a missing or extra key is
 * a compile error, and `strings.test.ts` checks nothing is left blank.
 * `{name}` placeholders are filled with `fill()` from `i18n.ts`. */

export const en = {
  brand: 'Future Einzo',
  language: { label: 'Language', en: 'English', bn: 'বাংলা' },

  nav: {
    home: 'Home',
    students: 'Students',
    sheets: 'Sheets',
    scan: 'Scan',
    reports: 'Reports',
  },

  sync: {
    queued: 'Queued',
    lastPull: 'Last pull',
    never: 'never',
    syncNow: 'Sync now',
    syncing: 'Syncing…',
    failed: 'Sync failed',
  },

  header: {
    schoolMenu: 'School menu',
    changeSchool: 'Change school / Remove school',
    signOut: 'Sign out',
  },

  select: {
    title: 'Select your school',
    subtitle: 'Search for your school once. This device will remember it.',
    label: 'School address name',
    hint: 'For example: sunrise-kg. Ask your school if you are not sure.',
    search: 'Find school',
    searching: 'Searching…',
    choose: 'Select this school',
    internetNote: 'Finding a school needs an internet connection once.',
    errors: {
      notFound: 'We could not find a school with that name. Check the spelling, or ask your school.',
      offline: 'No connection. Connect to the internet to find your school.',
      throttled: 'Too many searches. Please wait a minute and try again.',
      server: 'The server had a problem. Please try again in a moment.',
    },
  },

  signin: {
    title: 'Sign in',
    forSchool: 'Signing in to',
    identifier: 'Email or phone number',
    password: 'Password',
    submit: 'Sign in',
    submitting: 'Signing in…',
    noAccount: 'No account? Ask your school admin.',
    expired: 'Please sign in again.',
    parent: "Parents: please use your school's portal.",
    parentLink: 'Open the school portal',
    errors: {
      throttledWait: 'Too many attempts. Please wait {seconds} seconds and try again.',
      throttled: 'Too many attempts. Please wait a minute and try again.',
      offline: 'No connection. Connect to the internet to sign in.',
      unknown: 'Something went wrong. Please try again.',
      deviceBusy:
        'This device still has unsynced changes for "{school}". Select that school, sign in and sync first.',
    },
  },

  remove: {
    title: 'Remove this school?',
    body: 'You will be signed out and asked to choose a school again.',
    confirm: 'Remove school',
    cancel: 'Cancel',
    pendingTitle: 'Unsynced changes',
    pendingBody:
      'Changes not yet sent to the server: {count}. Sync them before removing this school so no work is lost.',
    syncFirst: 'Sync first',
    syncing: 'Syncing…',
    syncFailed: 'Could not sync. Check your connection and try again.',
    stillPending: 'Changes still not synced: {count}.',
  },
}

export type Strings = typeof en

export const bn: Strings = {
  brand: 'Future Einzo',
  language: { label: 'ভাষা', en: 'English', bn: 'বাংলা' },

  nav: {
    home: 'হোম',
    students: 'শিক্ষার্থী',
    sheets: 'শিট',
    scan: 'স্ক্যান',
    reports: 'রিপোর্ট',
  },

  sync: {
    queued: 'অপেক্ষমান',
    lastPull: 'সর্বশেষ আপডেট',
    never: 'কখনো না',
    syncNow: 'এখনই সিঙ্ক করুন',
    syncing: 'সিঙ্ক হচ্ছে…',
    failed: 'সিঙ্ক ব্যর্থ হয়েছে',
  },

  header: {
    schoolMenu: 'স্কুল মেনু',
    changeSchool: 'স্কুল পরিবর্তন / মুছে ফেলুন',
    signOut: 'সাইন আউট',
  },

  select: {
    title: 'আপনার স্কুল নির্বাচন করুন',
    subtitle: 'একবার স্কুল খুঁজে নিন। এই ডিভাইস সেটি মনে রাখবে।',
    label: 'স্কুলের ঠিকানার নাম',
    hint: 'যেমন: sunrise-kg। নিশ্চিত না হলে আপনার স্কুলকে জিজ্ঞাসা করুন।',
    search: 'স্কুল খুঁজুন',
    searching: 'খোঁজা হচ্ছে…',
    choose: 'এই স্কুল নির্বাচন করুন',
    internetNote: 'স্কুল খুঁজতে একবার ইন্টারনেট সংযোগ লাগে।',
    errors: {
      notFound: 'এই নামে কোনো স্কুল পাওয়া যায়নি। বানান দেখুন, অথবা আপনার স্কুলকে জিজ্ঞাসা করুন।',
      offline: 'ইন্টারনেট সংযোগ নেই। স্কুল খুঁজতে ইন্টারনেটে সংযুক্ত হন।',
      throttled: 'অনেকবার খোঁজা হয়েছে। এক মিনিট অপেক্ষা করে আবার চেষ্টা করুন।',
      server: 'সার্ভারে সমস্যা হয়েছে। কিছুক্ষণ পরে আবার চেষ্টা করুন।',
    },
  },

  signin: {
    title: 'সাইন ইন',
    forSchool: 'সাইন ইন করছেন:',
    identifier: 'ইমেইল বা ফোন নম্বর',
    password: 'পাসওয়ার্ড',
    submit: 'সাইন ইন',
    submitting: 'সাইন ইন হচ্ছে…',
    noAccount: 'অ্যাকাউন্ট নেই? আপনার স্কুলের অ্যাডমিনকে বলুন।',
    expired: 'অনুগ্রহ করে আবার সাইন ইন করুন।',
    parent: 'অভিভাবকগণ, অনুগ্রহ করে আপনার স্কুলের পোর্টাল ব্যবহার করুন।',
    parentLink: 'স্কুলের পোর্টাল খুলুন',
    errors: {
      throttledWait: 'অনেকবার চেষ্টা করা হয়েছে। {seconds} সেকেন্ড অপেক্ষা করে আবার চেষ্টা করুন।',
      throttled: 'অনেকবার চেষ্টা করা হয়েছে। এক মিনিট অপেক্ষা করে আবার চেষ্টা করুন।',
      offline: 'ইন্টারনেট সংযোগ নেই। সাইন ইন করতে ইন্টারনেটে সংযুক্ত হন।',
      unknown: 'কিছু একটা ভুল হয়েছে। আবার চেষ্টা করুন।',
      deviceBusy:
        'এই ডিভাইসে "{school}" স্কুলের কিছু পরিবর্তন এখনও সিঙ্ক হয়নি। আগে সেই স্কুল নির্বাচন করে সাইন ইন করুন এবং সিঙ্ক করুন।',
    },
  },

  remove: {
    title: 'এই স্কুল মুছে ফেলবেন?',
    body: 'আপনি সাইন আউট হয়ে যাবেন এবং আবার স্কুল নির্বাচন করতে হবে।',
    confirm: 'স্কুল মুছুন',
    cancel: 'বাতিল',
    pendingTitle: 'অসিঙ্ক পরিবর্তন আছে',
    pendingBody:
      'সার্ভারে এখনও পাঠানো হয়নি এমন পরিবর্তন: {count}টি। কাজ হারানো এড়াতে স্কুল মুছে ফেলার আগে সিঙ্ক করুন।',
    syncFirst: 'আগে সিঙ্ক করুন',
    syncing: 'সিঙ্ক হচ্ছে…',
    syncFailed: 'সিঙ্ক করা যায়নি। সংযোগ দেখে আবার চেষ্টা করুন।',
    stillPending: 'এখনও সিঙ্ক হয়নি এমন পরিবর্তন: {count}টি।',
  },
}
