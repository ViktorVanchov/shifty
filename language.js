(() => {
  'use strict';
  const translations = {
    skip: 'Кон содржината',
    navRestaurants: 'За локали',
    navWorkers: 'За работници',
    navHow: 'Како функционира',
    themeLabel: 'Тема на изгледот',
    themeSystem: 'Системска',
    themeLight: 'Светла',
    themeDark: 'Темна',
    joinWaitlist: 'На листата на чекање',
    launchLabel: 'Ново поглавје за угостителството',
    heroTitle: 'Добри луѓе.<br><span>Одлични смени.</span>',
    heroIntro: 'Вистинските луѓе. Вистинското место.<br>Мала помош за да се поврзат.',
    heroDescription: 'Ја подготвуваме пилот-верзијата на Shifty за локали и угостителски работници. Пријавете го вашиот интерес на листата на чекање пред почетокот.',
    needStaff: 'Барам персонал',
    lookingForWork: 'Барам работа',
    heroNote: 'Изберете ја вашата улога. Формуларот е веднаш подолу.',
    mascotCaption: 'Тука за луѓето зад добрата услуга.',
    bandTitle: 'Добрата услуга започнува со добар тим.',
    bandBody: 'Една заедница. Два начина да се приклучите.',
    waitlistEyebrow: 'Листа на чекање за пилот-верзијата',
    waitlistTitle: 'Која е вашата страна на масата?',
    waitlistIntro: 'Изберете го соодветниот формулар. Ќе преминете на Google Forms за да пополните краток формулар на македонски јазик.',
    restaurantEyebrow: 'За ресторани и локали',
    restaurantTitle: 'За одлична услуга е потребен одличен тим.',
    restaurantIntro: 'Ви треба помош во тимот? Пријавете го интересот на вашиот локал за пилот-верзијата на Shifty.',
    restaurantBenefit1: 'За сопственици, менаџери и тимови на локали',
    restaurantBenefit2: 'Име на локалот и контакт информации',
    restaurantAction: 'Пријави локал на листата на чекање',
    workerEyebrow: 'За угостителски работници',
    workerTitle: 'Вашите вештини заслужуваат можност.',
    workerIntro: 'Ве интересира флексибилна работа во угостителството? Пријавете се на листата за пилот-верзијата на Shifty.',
    workerBenefit1: 'За луѓе што бараат работа во угостителството',
    workerBenefit2: 'Вашето име, град и контакт информации',
    workerAction: 'Пријави се на листата за работници',
    formNote: 'Се отвора Google Forms · На македонски',
    waitlistExplainer: 'Со ова пријавувате интерес за пилот-верзијата. Не се создава Shifty профил и не се резервира смена.',
    howEyebrow: 'Едноставен прв чекор',
    howTitle: 'Од „здраво“ до листата на чекање.',
    step1Title: 'Изберете ја вашата улога',
    step1Body: 'Локал што бара персонал или лице што бара работа? Изберете ја соодветната листа погоре.',
    step2Title: 'Пополнете го формуларот',
    step2Body: 'Продолжете на Google Forms, внесете ги вашите податоци и испратете го формуларот. Двата формулари се на македонски.',
    step3Title: 'Дознајте повеќе за пилот-верзијата',
    step3Body: 'Тимот на Shifty ќе ве контактира со повеќе информации за пилот-верзијата. Датумот за почеток сè уште не е објавен.',
    faqEyebrow: 'Добро е да се знае',
    faqTitle: 'Неколку работи,<br>сосема јасно.',
    faqIntro: 'На почеток сме. Еве што значи пријавувањето во моментов.',
    faqQuestion1: 'За што се пријавувам?',
    faqAnswer1: 'Изразувате интерес за пилот-верзијата на Shifty. По испраќањето на Google формуларот, тимот може да ве контактира со повеќе детали. Пријавувањето не гарантира работа, персонал или место во пилот-програмата.',
    faqQuestion2: 'Можам ли да се најавам или да разгледувам смени?',
    faqAnswer2: 'Оваа веб-страница во моментов служи за листата на чекање за пилот-верзијата. Shifty профили, најава и разгледување смени сè уште не се достапни тука.',
    faqQuestion3: 'Зошто копчето отвора Google Forms?',
    faqAnswer3: 'Користиме Google Forms за да собереме интерес за пилот-верзијата. Формуларите за локали и работници се одделни и двата се на македонски. Пополнете го и испратете го соодветниот формулар за да се приклучите на листата на чекање.',
    faqQuestion4: 'За кого е Shifty?',
    faqAnswer4: 'За угостителски локали што бараат персонал и луѓе заинтересирани за повремена или краткорочна работа во угостителството. Градиме една заедница за двете страни.',
    closingEyebrow: 'Да започнеме со поврзување',
    closingTitle: 'Вашето следно поглавје започнува со здраво.',
    tagline: 'Добри луѓе. Одлични смени.',
    faqLink: 'Прашања за листата'
  };
  const copy = {
    en: {
      title: 'Shifty — Good people. Great shifts.',
      description: 'Shifty is preparing its hospitality pilot. Join the restaurant or worker waitlist and express your interest before launch.',
      socialDescription: 'A new connection for hospitality. Choose your role and join the Shifty pilot waitlist.',
      home: 'Shifty home', navigation: 'Main navigation', footerNavigation: 'Footer navigation', language: 'Language'
    },
    mk: {
      title: 'Shifty — Добри луѓе. Одлични смени.',
      description: 'Shifty ја подготвува својата пилот-верзија за угостителството. Приклучете се на листата на чекање за локали или работници.',
      socialDescription: 'Ново поврзување во угостителството. Изберете ја вашата улога и пријавете интерес за пилот-верзијата на Shifty.',
      home: 'Почетна страница на Shifty', navigation: 'Главна навигација', footerNavigation: 'Навигација во подножјето', language: 'Јазик'
    }
  };
  const content = [...document.querySelectorAll('[data-i18n]')];
  const buttons = [...document.querySelectorAll('[data-language]')];
  const english = new Map(content.map(element => [element, element.innerHTML]));
  const storageKey = 'shifty-language';
  const supported = language => language === 'mk' || language === 'en';

  function setLanguage(language, { remember = false } = {}) {
    if (!supported(language)) return;
    const text = copy[language];
    document.documentElement.lang = language;
    content.forEach(element => {
      // Only fixed, site-authored copy is inserted as HTML.
      element.innerHTML = language === 'en' ? english.get(element) : translations[element.dataset.i18n] ?? english.get(element);
    });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.language === language)));
    document.title = text.title;
    document.querySelector('meta[name="description"]').content = text.description;
    document.querySelector('meta[property="og:title"]').content = text.title;
    document.querySelector('meta[property="og:description"]').content = text.socialDescription;
    document.querySelectorAll('.site-name').forEach(element => element.setAttribute('aria-label', text.home));
    document.querySelector('.site-header nav').setAttribute('aria-label', text.navigation);
    document.querySelector('.site-footer nav').setAttribute('aria-label', text.footerNavigation);
    document.querySelector('.language-switch').setAttribute('aria-label', text.language);
    if (remember) {
      try { localStorage.setItem(storageKey, language); } catch { /* Switching works without storage. */ }
    }
  }
  buttons.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.language, { remember: true })));
  let saved;
  try { saved = localStorage.getItem(storageKey); } catch { /* Use the browser preference. */ }
  setLanguage(supported(saved) ? saved : navigator.language.toLowerCase().startsWith('mk') ? 'mk' : 'en');
})();
