export default {
  ui: {
    skip: 'Skip to main content', language: 'Language', home: 'Home', privacy: 'Privacy policy', support: 'Support',
    sitePrivacy: 'Website privacy', appStore: 'Download on the App Store', updated: 'Effective date',
    undated: 'Draft, not yet in effect', contents: 'On this page',
    draft: 'This is a preview draft. Its content has not been confirmed.',
    demo: 'Interactive illustration, not the actual app',
    about: 'About',
  },
  home: {
    title: 'LeeFoundry: a studio making iPhone tools',
    description: 'LeeFoundry is a studio making iPhone tools. Each one does a single job well, with no account, ads or tracking.',
    statement: 'We make iPhone tools that each do one job well.',
    why: 'Checking a bill or comparing a few numbers often means going back and forth between apps. We want to remove those steps, so you can finish on one screen.',
    beliefsTitle: 'Our principles',
    beliefs: [
      ['No account', 'Open it and start. We have no servers, and the apps don’t send us your photos or content.'],
      ['No ads or tracking', 'There are no ads, analytics or tracking tools in our apps.'],
      ['Pay once', 'The basics are free. If you need more, buy Pro once. There is no subscription.'],
    ],
    worksTitle: 'Work',
  },
  policyCommon: [
    ['Children', ['The app does not knowingly collect personal information from children. If you believe a child has emailed us personal information, tell us and we will delete it.']],
    ['Changes to this policy', ['If this policy changes, we will update this page and the effective date.']],
  ],
  policyContact: ['Contact us', 'If you have a question about this policy, email'],
  appleLink: ['Apple Privacy Policy', 'https://www.apple.com/legal/privacy/'],
  support: {
    lead: 'Start with the common questions. If the answer isn’t here, email us.',
    faqTitle: 'Common questions', contactTitle: 'Email us',
    contact: 'Tell us what happened, which device you use and its iOS version. Before attaching a screenshot, cover personal details such as card numbers.',
    subject: (name) => `${name} support`,
  },
  site: {
    title: 'Website privacy',
    lead: 'This website has no ads, analytics or forms, and does not use cookies.',
    sections: [
      ['Language choice', ['When you change the language yourself, the site saves your choice in this browser for next time. Clearing the browser’s website data deletes it.']],
      ['Hosting', ['The site is hosted on GitHub Pages. GitHub logs visitors’ IP addresses for security purposes, as described in its privacy statement. We do not receive those logs.']],
    ],
    link: ['GitHub General Privacy Statement', 'https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement'],
  },
};
