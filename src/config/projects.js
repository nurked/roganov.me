// Products Ivan ships, shown on the homepage and emitted as an ItemList in the
// site-wide JSON-LD so search engines and LLMs tie them all to the same author.
export const projects = [
  {
    id: 'kiddos',
    url: 'https://kiddos.dev',
    schemaType: 'SoftwareApplication',
    schemaId: 'https://kiddos.dev/#app',
    i18n: {
      en: {
        name: 'KidDOS',
        tagline: 'A computer small enough for a kid to explore',
        pitch:
          'A fake computer inside your real one, for kids about 7 to 13: a fullscreen CRT terminal with a real Unix shell, a virtual drive, a manual, BASIC, C and Go in a sandbox, and games whose source the kid can read and change. No internet, nothing to break. Free and open source.',
        links: [
          { label: 'kiddos.dev', href: 'https://kiddos.dev/' },
          { label: 'How to teach your kid programming', href: 'https://kiddos.dev/how-to-teach-kids-programming/' },
        ],
      },
      ru: {
        name: 'KidDOS',
        tagline: 'Компьютер, достаточно маленький, чтобы ребёнок изучил его целиком',
        pitch:
          'Ненастоящий компьютер внутри настоящего, для детей примерно 7–13 лет: полноэкранный ЭЛТ-терминал с настоящим Unix-шеллом, виртуальный диск, мануал, Бейсик, C и Go в песочнице и игры, исходники которых ребёнок может прочитать и поменять. Без интернета, ломать нечего. Бесплатно, с открытым кодом.',
        links: [
          { label: 'kiddos.dev', href: 'https://kiddos.dev/' },
          { label: 'Как учить ребёнка программировать (англ.)', href: 'https://kiddos.dev/how-to-teach-kids-programming/' },
        ],
      },
    },
  },
  {
    id: 'skypeck',
    url: 'https://skypeck.fun',
    schemaType: 'VideoGame',
    schemaId: 'https://skypeck.fun/#game',
    i18n: {
      en: {
        name: 'SkyPeck',
        tagline: 'A flying game kids control with their whole body',
        pitch:
          'Spread your wings in front of the camera, lean to turn, flap to fly. Pose detection runs entirely on the device, so the camera never uploads anything. For iPad, iPhone, Mac and PC.',
        links: [{ label: 'skypeck.fun', href: 'https://skypeck.fun/' }],
      },
      ru: {
        name: 'SkyPeck',
        tagline: 'Летаешь всем телом',
        pitch:
          'Расправь руки перед камерой, наклонись, чтобы повернуть, махни, чтобы взлететь. Распознавание позы работает целиком на устройстве, камера ничего никуда не отправляет. Для iPad, iPhone, Mac и PC.',
        links: [{ label: 'skypeck.fun', href: 'https://skypeck.fun/' }],
      },
    },
  },
  {
    id: 'attentive-listener',
    url: 'https://attentivelistener.com',
    schemaType: 'SoftwareApplication',
    schemaId: 'https://attentivelistener.com/#app',
    i18n: {
      en: {
        name: 'Attentive Listener',
        tagline: 'Lectures on audio CDs, with nothing in the way',
        pitch:
          'A Mac app for listening to lectures on audio CDs. Pause, and the text of that moment appears: the sentence you stopped in, the one before and the one after. Click any word and its definition opens beside it. The same disc plays on your iPhone and iPad. Free, with no ads and no tracking.',
        links: [
          { label: 'attentivelistener.com', href: 'https://attentivelistener.com/' },
          { label: 'Download for Mac', href: 'https://attentivelistener.com/download.html' },
        ],
      },
      ru: {
        name: 'Attentive Listener',
        tagline: 'Лекции на аудио-CD, и ничего лишнего',
        pitch:
          'Приложение для Mac, чтобы слушать лекции на аудио-CD. Ставишь на паузу, и появляется текст этого места: предложение, на котором остановился, предыдущее и следующее. Нажми на любое слово, и рядом откроется его определение. Тот же диск играет на iPhone и iPad. Бесплатно, без рекламы и слежки.',
        links: [
          { label: 'attentivelistener.com', href: 'https://attentivelistener.com/' },
          { label: 'Скачать для Mac', href: 'https://attentivelistener.com/download.html' },
        ],
      },
    },
  },
  {
    id: 'cuetiles',
    url: 'https://github.com/nurked/cuetiles',
    schemaType: 'SoftwareApplication',
    schemaId: 'https://github.com/nurked/cuetiles#app',
    i18n: {
      en: {
        name: 'CueTiles',
        tagline: 'Tap a tile, the sound plays',
        pitch:
          'An instant-play soundboard for live events, for Mac, iPad and iPhone. Fades, crossfades and trimming are built in, tiles take colours, emojis and keys, and an iPad can run the board on a Mac over the network. Free and open source, with no ads and no accounts.',
        links: [
          { label: 'Source on GitHub', href: 'https://github.com/nurked/cuetiles' },
          { label: 'Download for Mac', href: 'https://github.com/nurked/cuetiles/releases/latest' },
          { label: 'Why I built it', href: '/blog/cuetiles/' },
          { label: 'Support it, from $50', href: 'https://buy.stripe.com/28E9AM04l5kF75l7RE67S00' },
        ],
      },
      ru: {
        name: 'CueTiles',
        tagline: 'Нажал на плитку, звук пошёл',
        pitch:
          'Саундборд для живых событий, для Mac, iPad и iPhone. Затухание, плавные переходы и обрезка встроены, плиткам задаются цвета, эмодзи и клавиши, а с айпада можно по сети управлять доской на Маке. Бесплатно, с открытым кодом, без рекламы и аккаунтов.',
        links: [
          { label: 'Код на GitHub', href: 'https://github.com/nurked/cuetiles' },
          { label: 'Скачать для Mac', href: 'https://github.com/nurked/cuetiles/releases/latest' },
          { label: 'Зачем я его написал', href: '/ru/blog/cuetiles/' },
          { label: 'Поддержать, от $50', href: 'https://buy.stripe.com/28E9AM04l5kF75l7RE67S00' },
        ],
      },
    },
  },
];

export function projectsItemList(siteUrl) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${siteUrl}/#projects`,
    name: 'Projects by Ivan Roganov',
    itemListElement: projects.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': p.schemaType,
        '@id': p.schemaId,
        name: p.i18n.en.name,
        url: p.url,
        description: p.i18n.en.pitch,
        author: { '@id': `${siteUrl}/#person` },
        creator: { '@id': `${siteUrl}/#person` },
      },
    })),
  };
}
