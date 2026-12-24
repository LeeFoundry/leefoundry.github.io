export default {
  ui: {
    skip: 'Skip to main content', language: 'Language', home: 'Home', privacy: 'Privacy policy', support: 'Support',
    sitePrivacy: 'Website privacy', appStore: 'Download on the App Store', updated: 'Effective date',
    undated: 'Draft, not yet in effect', contents: 'On this page',
    draft: 'This is a preview draft. Its content has not been confirmed.',
    demo: 'Interactive illustration, not the actual app',
    more: (name) => `About ${name}`,
  },
  home: {
    title: 'LeeFoundry: iPhone tools that save you switching apps',
    description: 'LeeFoundry makes FloatCalc, a calculator for the numbers in your pictures.',
    h1: 'Stop switching between apps.',
    lead: 'LeeFoundry makes small iPhone tools that let you check a bill or add up a receipt while you’re still looking at it.',
    beliefsTitle: 'What we stand by',
    beliefs: [
      ['No account', 'Open it and start. We have no servers, and the apps don’t send us your photos or content.'],
      ['No ads or tracking', 'There are no ads, analytics or tracking tools in our apps.'],
      ['Pay once', 'The basics are free. If you need more, buy Pro once. There is no subscription.'],
    ],
  },
  apps: {
    floatcalc: {
      name: 'FloatCalc', tagline: 'Tap a number in a picture to add it up.',
      summary: 'Your receipt, bill or quote stays on screen with the calculator below it. There’s nothing to memorize and nothing to retype.',
      title: 'FloatCalc: tap numbers in a picture to calculate',
      requires: 'iPhone and iPad with iOS 17 or later',
      demoLabel: 'A receipt with amounts you can tap', demoHint: 'Tap an amount to add or remove it',
      demoTitle: 'Dinner receipt', demoItems: [['Ramen', 380], ['Dumplings', 120], ['Fried rice', 220], ['Oolong tea', 60]], demoTotal: 'Total',
      sections: [
        ['Start with the file you have', 'Use a screenshot, photo, PDF, text file or the clipboard. You can add up to 10 PDF pages at a time.'],
        ['See what you’ve already counted', 'Each number you add is marked in order. Tap it again to take it out, without starting over.'],
        ['It asks when a number is unclear', 'Uncertain numbers are flagged for you to check or correct. Recognition can make mistakes, so check important amounts yourself.'],
        ['Find a calculation later', 'Every calculation keeps its steps. Search for one, correct a number and it recalculates.'],
      ],
      shots: [['floatcalc-home-en', 'FloatCalc home screen, with picture and file options above a calculator']],
      planTitle: 'Free and Pro',
      plan: ['The calculator and history are free. You can add 1 new picture or PDF a day and keep your latest draft.', 'Pro removes the daily limit, keeps up to 20 drafts and adds more themes and key feels, with a one-time purchase.'],
    },
  },
  privacy: {
    floatcalc: {
      title: 'FloatCalc Privacy Policy',
      lead: 'Number recognition and calculations run on your device, with no servers, ads, analytics, or tracking. Your photos, calculations, and history are stored on your device, and we never receive them. If you use iCloud Backup or back up to a computer, this content may be included in your own backups.',
      sections: [
        ['Information we collect', [
          'You don’t need an account to use FloatCalc. The app does not send us your pictures, calculations or usage history.',
          'We only receive an email if you choose to send feedback. It includes your message, your email address, the sender name shown on the email and any attachments you add. An email started from the app is filled in with your app version, iOS version and device model, which you can delete before sending. We use this information only to answer you and look into the problem, and keep it only as long as that takes.',
        ]],
        ['Information stored on your device', [
          'When you add a picture, PDF or text, FloatCalc keeps its own copy as an image, along with the numbers it recognized and the text on the same line, your steps, results and titles, so you can continue later.',
          'Content you send to FloatCalc from the share sheet is first saved on your device and is loaded only after you open FloatCalc. Once it is loaded, the temporary shared file is deleted and the content is kept as a draft. Content that has not been loaded stays on the Home screen, where you can load or delete it. Up to 20 items are kept.',
          'Numbers are recognized on your device. The password for a protected PDF is used only to open it and is not saved. The image saved after opening is not protected by that password.',
          'This information is protected by iOS. FloatCalc does not add its own encryption.',
        ]],
        ['Permissions the app asks for', [
          ['Photos: to get your latest screenshot. You can also pick photos yourself without giving access to your whole library.', 'Camera: to take a photo to calculate from. It is not saved to your photo library.', 'Clipboard: read only when you paste or use Calculate Clipboard.'],
          'You can turn off access to Photos and Camera in iOS Settings at any time.',
          'On iOS 18 or later, the total and draft title may appear in the Dynamic Island or on the Lock Screen when you leave the app. The title may come from text in the picture. You can turn this off in FloatCalc’s settings.',
        ]],
        ['Services handled by Apple', [
          'Apple’s App Store handles Pro purchases, tips and restoring purchases, and the app checks your purchases with Apple. We do not receive your payment card details.',
          'When getting your latest screenshot, FloatCalc does not download the original from iCloud. If a photo you pick yourself is only in iCloud Photos, iOS may download it from your iCloud first. That transfer is between you and Apple and does not pass through us.',
          'If you have agreed in iOS Settings to share analytics with developers, Apple may give us crash and usage reports.',
          'Apple’s privacy policy explains how Apple handles this information.',
        ]],
        ['Sharing with third parties', ['We do not sell your information or give it to advertising or data companies. Emails you send us are delivered and stored by Google’s Gmail service on our behalf. Google protects this information under its terms and privacy policy, which we consider the same as or equal to the protection described in this policy. We do not share your information with any other third party.']],
        ['Backups, retention and deletion', [
          'If you use iCloud Backup or back up to a computer, your photos, calculations, history and shared content that has not been loaded may be included in your own backups. iCloud backups are stored in your Apple Account, and we cannot access them.',
          'The free version keeps 1 photo draft, and Pro keeps up to 20. When you load a new photo at the limit, FloatCalc asks you to confirm first. If you confirm, the oldest photo draft is deleted along with calculations that use numbers from that photo. Other calculations stay in History.',
          '“Clear All Drafts & Photos” in Settings deletes all photo drafts and their calculations, what is currently on the Home calculator, and shared content that has not been loaded. Calculations made without a photo are kept.',
          'On the History page opened from the Home screen, “Clear History” deletes all calculations in History and all photo drafts. It does not delete what is currently on the Home calculator or the earlier steps saved to restore the calculator. Use “Clear All Drafts & Photos” to clear those. In the History panel opened from the calculator, “Clear History” clears only the current draft’s history.',
          'You can also delete items one by one in History. Deleting a single calculation does not delete its photo draft, which has to be deleted separately. None of these deletions can be undone.',
          'Deleting the app deletes all FloatCalc data on the device. Data in backups has to be deleted separately.',
          'To have your emails to us deleted, write to us from the same address.',
        ]],
      ],
    },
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
    floatcalc: {
      title: 'FloatCalc Support',
      faq: [
        ['What if a number was read incorrectly?', 'Touch and hold the number in the picture, choose Edit Number and enter the right amount. The result is recalculated.'],
        ['I tapped the wrong number. What now?', 'Tap the same number again to take it out of the calculation.'],
        ['How many PDF pages can I add?', 'Up to 10 at a time. If the file has more, FloatCalc asks which pages to add.'],
        ['Why can’t I add another picture today?', 'The free version lets you add 1 new picture or PDF a day. Opening a draft you’ve kept doesn’t count, and the calculator still works.'],
        ['How do I delete pictures and calculations?', 'To delete photo drafts and their calculations, tap Clear All Drafts & Photos in Settings. To delete all calculations in History and all photo drafts, tap Clear History on the History page opened from the Home screen. To clear the Home calculator as well, also use Clear All Drafts & Photos. This cannot be undone.'],
        ['I already bought Pro. How do I restore it?', 'Sign in to the App Store with the Apple Account you bought it with, open the Pro upgrade screen and tap Restore Purchases.'],
        ['How do I ask for a refund?', 'Apple handles refunds. Request one at reportaproblem.apple.com.'],
      ],
    },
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
