const config = document.querySelector('[data-site-privacy]');
const storageKey = 'website-privacy-choice-v2';
const preferenceLifetime = 180 * 24 * 60 * 60 * 1000;

const copy = {
  en: {
    title: 'Cookies & privacy',
    settingsTitle: 'Cookie settings',
    description: 'Essential storage only.',
    settings: 'Cookie settings',
    essentials: 'Use essentials',
    reject: 'Reject',
    close: 'Reject optional cookies and close',
    privacy: 'Privacy notice',
    essentialLabel: 'Essential storage',
    essentialStatus: 'Always on',
    essentialDescription: 'Saves your privacy choice on this device for up to 180 days.',
    motionDescription: 'This site also saves your decorative motion preference when you change it.',
    optionalLabel: 'Optional cookies',
    optionalStatus: 'Off',
    optionalDescription: 'This site does not set analytics or advertising cookies.',
    done: 'Done',
  },
  hi: {
    title: 'कुकीज़ और गोपनीयता',
    settingsTitle: 'कुकी सेटिंग्स',
    description: 'केवल ज़रूरी स्टोरेज।',
    settings: 'कुकी सेटिंग्स',
    essentials: 'ज़रूरी स्टोरेज रखें',
    reject: 'अस्वीकार करें',
    close: 'वैकल्पिक कुकीज़ अस्वीकार करें और सूचना बंद करें',
    privacy: 'गोपनीयता सूचना',
    essentialLabel: 'ज़रूरी स्टोरेज',
    essentialStatus: 'हमेशा चालू',
    essentialDescription: 'आपकी गोपनीयता पसंद इस डिवाइस पर 180 दिनों तक सहेजता है।',
    motionDescription: 'साइट सजावटी एनिमेशन की पसंद भी सहेजती है, जब आप उसे बदलते हैं।',
    optionalLabel: 'वैकल्पिक कुकीज़',
    optionalStatus: 'बंद',
    optionalDescription: 'यह साइट विश्लेषण या विज्ञापन के लिए कुकीज़ सेट नहीं करती।',
    done: 'हो गया',
  },
};

function hasSavedPreference() {
  try {
    // Version 1 could save an essentials choice merely by closing settings.
    window.localStorage.removeItem('website-privacy-essentials-v1');
    const saved = JSON.parse(window.localStorage.getItem(storageKey));
    return (saved?.choice === 'essentials' || saved?.choice === 'rejected') &&
      saved.expiresAt > Date.now();
  } catch {
    return false;
  }
}

const panel = document.createElement('section');
panel.className = 'site-privacy-panel';
panel.setAttribute('aria-labelledby', 'site-privacy-title');
panel.hidden = true;
panel.innerHTML = `
  <h2 id="site-privacy-title" tabindex="-1" data-site-privacy-copy="title"></h2>
  <button type="button" class="site-privacy-close" data-site-privacy-dismiss><span aria-hidden="true">×</span></button>
  <div data-site-privacy-summary>
    <p data-site-privacy-copy="description"></p>
  </div>
  <dl class="site-privacy-options" data-site-privacy-options hidden>
    <div>
      <dt><span data-site-privacy-copy="essentialLabel"></span><span data-site-privacy-copy="essentialStatus"></span></dt>
      <dd data-site-privacy-copy="essentialDescription"></dd>
    </div>
    <div>
      <dt><span data-site-privacy-copy="optionalLabel"></span><span data-site-privacy-copy="optionalStatus"></span></dt>
      <dd data-site-privacy-copy="optionalDescription"></dd>
    </div>
  </dl>
  <div class="site-privacy-actions" data-site-privacy-actions>
    <button type="button" class="site-privacy-action" data-site-privacy-reject data-site-privacy-copy="reject"></button>
    <button type="button" class="site-privacy-action site-privacy-primary" data-site-privacy-confirm data-site-privacy-copy="essentials"></button>
  </div>
  <div class="site-privacy-links">
    <button type="button" class="site-privacy-link" data-site-privacy-settings data-site-privacy-copy="settings"></button>
    <button type="button" class="site-privacy-link" data-site-privacy-done data-site-privacy-copy="done" hidden></button>
    <a class="site-privacy-link" data-site-privacy-copy="privacy" hidden></a>
    <button type="button" class="site-privacy-link" data-site-privacy-translate lang="en">View in Hindi</button>
  </div>`;

const title = panel.querySelector('h2');
const summary = panel.querySelector('[data-site-privacy-summary]');
const options = panel.querySelector('[data-site-privacy-options]');
const actions = panel.querySelector('[data-site-privacy-actions]');
const settings = panel.querySelector('[data-site-privacy-settings]');
const done = panel.querySelector('[data-site-privacy-done]');
const reject = panel.querySelector('[data-site-privacy-reject]');
const confirm = panel.querySelector('[data-site-privacy-confirm]');
const dismiss = panel.querySelector('[data-site-privacy-dismiss]');
const translate = panel.querySelector('[data-site-privacy-translate]');
const privacyLink = panel.querySelector('a');
privacyLink.href = config.dataset.sitePrivacy;
const savesMotionPreference = config.hasAttribute('data-site-privacy-motion');
document.body.append(panel);

let language = 'en';
let settingsOpen = false;
let opener;

function renderPanel() {
  const labels = copy[language];
  panel.lang = language;
  for (const node of panel.querySelectorAll('[data-site-privacy-copy]')) {
    node.textContent = labels[node.dataset.sitePrivacyCopy];
  }
  if (savesMotionPreference) {
    panel.querySelector('[data-site-privacy-copy="essentialDescription"]').textContent =
      `${labels.essentialDescription} ${copy[language].motionDescription}`;
  }
  title.textContent = settingsOpen ? labels.settingsTitle : labels.title;
  dismiss.setAttribute('aria-label', labels.close);
  summary.hidden = settingsOpen;
  options.hidden = !settingsOpen;
  actions.hidden = settingsOpen;
  settings.hidden = settingsOpen;
  done.hidden = !settingsOpen;
  privacyLink.hidden = !settingsOpen;
  translate.textContent = language === 'en' ? 'View in Hindi' : 'View in English';
}

function openPanel({ showSettings = false, trigger } = {}) {
  opener = trigger;
  settingsOpen = showSettings;
  renderPanel();
  panel.hidden = false;
  if (trigger) title.focus();
}

function saveChoice(choice) {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify({
      choice,
      expiresAt: Date.now() + preferenceLifetime,
    }));
  } catch {
    // Storage can be unavailable in a private or restricted browser.
  }
  panel.hidden = true;
  opener?.focus();
  opener = undefined;
}

settings.addEventListener('click', () => {
  settingsOpen = true;
  renderPanel();
  title.focus();
});
done.addEventListener('click', () => {
  settingsOpen = false;
  renderPanel();
  settings.focus();
});
confirm.addEventListener('click', () => saveChoice('essentials'));
reject.addEventListener('click', () => saveChoice('rejected'));
dismiss.addEventListener('click', () => saveChoice('rejected'));
translate.addEventListener('click', () => {
  language = language === 'en' ? 'hi' : 'en';
  renderPanel();
});
panel.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') saveChoice('rejected');
});

document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return;
  const trigger = event.target.closest('[data-cookie-preferences], [data-privacy-language-toggle]');
  if (!trigger) return;
  if (trigger.hasAttribute('data-cookie-preferences')) {
    openPanel({ showSettings: true, trigger });
    return;
  }

  const translations = trigger.closest('[data-privacy-language]');
  const english = translations.querySelector('[data-privacy-copy="en"]');
  const hindi = translations.querySelector('[data-privacy-copy="hi"]');
  const showHindi = hindi.hidden;
  english.hidden = showHindi;
  hindi.hidden = !showHindi;
  trigger.textContent = showHindi ? 'View in English' : 'View in Hindi';
});

if (!hasSavedPreference()) openPanel();
