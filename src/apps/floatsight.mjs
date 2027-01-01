// 浮映：基本資料，加上各語言的介紹頁、隱私權政策和支援頁內容。日文用語以 App 的日文介面為準。
export default {
  id: 'floatsight',
  name: 'FloatSight',
  email: 'leefoundry2026+floatsight@gmail.com',
  appStore: '',
  keepPhrases: true, // 詞語不在行尾拆開，規則在 src/breaks.mjs
  policyDate: '2027-01-02',
  logoIn: ['zh-hant'],
  'zh-hant': {
    operator: ['LeeFoundry 是個人開發者使用的品牌名稱，並非公司。浮映由該開發者以個人身分開發與營運。', '本頁所稱「我們」即指該開發者。'],
    page: {
      name: '浮映',
      tagline: '把資料浮在畫面上，邊看邊用。',
      summary: '圖片、文字或影片會停在其他 App 上方。填寫資料、核對帳號或查看食譜時，無須反覆切換 App。',
      title: '浮映 FloatSight：把資料浮在畫面上',
      requires: 'iPhone，iOS 17 以上',
      demoLabel: '採買清單上方浮著一張食譜小卡',
      demoHint: '請試著拖移小卡',
      demoTitle: '採買清單',
      demoItems: ['小番茄 300 克', '羅勒 1 把', '大蒜'],
      cardTitle: '番茄羅勒義大利麵',
      cardRows: [['義大利麵', '200 克'], ['小番茄', '300 克'], ['羅勒', '1 把'], ['大蒜', '3 瓣'], ['橄欖油', '3 大匙']],
      sections: [
        ['支援多種內容', '拷貝的文字或圖片、最新截圖、照片圖庫中的照片與影片，或直接拍照並裁切。在 App 內拍攝的照片不會存入「照片」。'],
        ['號碼與長文更易閱讀', '長串帳號與卡號每 4 碼以不同顏色顯示，有助於減少看錯或漏看。多行文字自動拆頁，並提供「自動捲動」與「朗讀數字」。'],
        ['常用資料存成小卡', '儲存一次，之後點一下即可懸浮。小卡可用群組分類，也可以搜尋照片中的文字。'],
        ['以保險箱保護重要小卡', '小卡內容加密儲存於裝置上，使用 Face ID、Touch ID 或密碼解鎖後才能查看。離開 App 時自動鎖定。'],
        ['快速開始懸浮', '可從分享表單、主畫面圖示或動作按鈕（支援的機型）開始。iOS 18 以上也可加入控制中心。'],
      ],
      shots: [
        ['floatsight-reminders-zh-hant', '食譜懸浮在提醒事項上方'],
        ['floatsight-home-zh-hant', '浮映首頁，可懸浮剪貼簿、截圖、文字、照片和影片'],
        ['floatsight-quick-zh-hant', '「常用」分頁，列出旅館地址、會議 ID 等小卡'],
        ['floatsight-vault-zh-hant', '「保險箱」分頁，列出旅行信用卡、護照號碼等小卡'],
      ],
      assurance: {
        title: "你存放的內容|離線保存在 iPhone，\n浮映不會上傳",
        lead: "敏感內容可放入保險箱加密，以 Face ID 或 iPhone 密碼解鎖",
        items: [
          "小卡存放在 App 內，不同步到雲端；浮映沒有自有伺服器，不會上傳你的內容",
          "沒有網路也能懸浮照片、文字與裝置上的影片，並使用小卡、保險箱與照片文字辨識",
          "保險箱內容以 AES-256 加密，金鑰只存在這台 iPhone；「常用」小卡不在保險箱，不具這層加密",
          "保險箱小卡的標題在解鎖前仍可能出現在主畫面選單與系統搜尋；內文與照片不會",
          "換機時小卡不會移轉，須在新 iPhone 重新建立",
        ],
        link: "閱讀隱私權政策",
      },
      planTitle: '免費版和 Pro',
      plan: ['免費版的懸浮次數不限，可存 2 張「常用」小卡和 1 張「保險箱」小卡。', 'Pro 不限小卡張數，一次買斷。'],
    },
    privacy: {
      title: '浮映 FloatSight 隱私權政策',
      lead: '浮映沒有自有伺服器，不收集使用紀錄，也不會上傳你的內容。小卡僅儲存於你的裝置，App 也不會將照片傳送給我們。',
      sections: [
        [
          '我們收集的資料',
          [
            '使用浮映無須註冊帳號。App 不含廣告，也不使用分析或追蹤工具。',
            '僅在你主動寄送意見回饋時，我們才會收到郵件內容、你的電子郵件地址、郵件中顯示的寄件者名稱，以及你加入的附件。從 App 寄送時，內文會預先填入 App 版本、iOS 版本和機型，你可以在寄出前刪除。這些資料僅用於回覆與處理你的問題，並只保留至處理完成所需的時間。',
            '在部分地區，App 會在你寄送意見回饋前提醒：如你未滿 18 歲，請由家長或監護人與我們聯絡。',
          ],
        ],
        [
          '存在裝置上的資料',
          [
            '「保險箱」小卡的標題、文字、照片與照片辨識文字，均以 AES-256 加密儲存於裝置上。照片中的文字僅在裝置上辨識。加密金鑰存放於這台裝置的鑰匙圈，不會同步至 iCloud。群組名稱、更新時間等整理資訊不在此加密範圍內。',
            '為方便快速開啟，小卡標題與群組名稱會提供給 iOS，並可能顯示於主畫面圖示選單、系統搜尋、「捷徑」和 Siri，查看時無須解鎖保險箱。保險箱小卡未填標題時，會使用不含內容的中性名稱，例如「帳務金融 1」。自行命名時，請勿在標題中填入卡號或密碼。',
            '「常用」小卡未經 App 額外加密，由 iOS 的檔案保護功能保護。未填標題時，會以文字或照片中的第一行文字作為標題。',
            '懸浮照片或影片時，浮映會在裝置上建立暫存檔案。暫存檔案由 iOS 保護，不在保險箱的加密範圍內。',
            '分享文字、網址、PNG 圖片（例如截圖）或多張圖片，或使用「用浮映懸浮」時，內容會暫存於裝置與通知中，不經過網路。開啟浮映載入後，通知與待載入的紀錄即移除，圖片則依下述暫存檔案的方式清除。僅滑除通知不會刪除暫存的內容。再次分享時，前一次分享但尚未開啟的內容會隨即刪除。若你一直未開啟浮映，也未再次分享，暫存的內容會持續保留，沒有時間上限。',
            '在分享表單中選擇「浮映」分享單張 HEIC 或 JPEG 圖片，或從「檔案」以浮映開啟單張圖片時，iOS 會提供一份副本給浮映，載入後即刪除，不影響原始檔案。載入的圖片則依下述暫存檔案的方式清除。',
            '保險箱小卡的懸浮窗關閉後，內容與暫存檔案會立即清除。若 App 在懸浮期間意外中止，暫存檔案會在下次啟動時清除。已載入但未懸浮的保險箱內容，會在你離開 App 後清除。離開 App 時，保險箱也會自動鎖定。',
            '其他內容的懸浮窗關閉後，內容會保留於首頁，方便你再次懸浮。暫存檔案會在你清除內容、載入其他內容，或之後重新啟動 App 時刪除。少數情況下（例如檔案在啟動前 2 分鐘內建立），會保留至下一次清除。',
            '為了在適當時機顯示 App Store 評分視窗，浮映會在裝置上記錄懸浮的次數、使用天數、最近一次懸浮的日期，以及上次請求顯示評分視窗時的 App 版本。這些紀錄不含懸浮內容，也不會傳送給我們。',
          ],
        ],
        [
          'App 會要求的權限',
          [
            [
              '照片：用於取得最新截圖。你也可以自行選取照片，無須開放整個相簿。',
              '相機：用於拍攝要懸浮或儲存為小卡的內容。照片不會寫入系統相簿。',
              'Face ID：用於解鎖保險箱。你也可以使用密碼，部分機型則使用 Touch ID。驗證由 iOS 處理，我們不會取得臉部、指紋或密碼資料。',
              '通知：分享文字、網址、PNG 圖片或多張圖片，或使用「用浮映懸浮」時，用於提醒你開啟浮映並載入內容。通知可能會顯示第一張圖片的縮圖，實際顯示方式依你的 iOS 通知設定而定。通知並非使用浮映的必要權限。',
              '剪貼簿：僅在你使用懸浮剪貼簿的功能，或點一下系統的「貼上」按鈕時讀取內容。為顯示按鈕圖示，首頁只會檢查剪貼簿內容的類型（圖片、文字或網址），不會讀取內容。',
            ],
            '你可以隨時在 iOS「設定」中關閉照片、相機、Face ID 和通知權限。',
          ],
        ],
        [
          '由 Apple 處理的服務',
          [
            '購買 Pro、小費和回復購買項目均由 Apple 的 App Store 處理，App 會透過 Apple 確認購買紀錄。我們不會取得你的付款卡資料。',
            '浮映不會自行從 iCloud 下載照片。若你在系統照片選擇器中選取的照片或影片存放於「iCloud 照片」，iOS 可能會先從你的 iCloud 下載。此傳輸在你與 Apple 之間進行，不經過我們。',
            '在法律要求的地區，浮映會透過 iOS 請求你的年齡範圍，僅用於遵循適用法規。我們不會取得你的生日，也不會儲存年齡範圍，或將其傳送給我們或第三方。浮映僅在裝置上記錄請求的日期；若請求未完成，也會記錄失敗次數與當時的 iOS 版本，用於決定何時再次請求。這些紀錄不含年齡資訊，也已設定為不納入備份。所有功能均不受年齡範圍影響。',
            '如果你在 iOS 設定中同意與開發者分享分析資料，Apple 可能會提供我們當機和使用狀況的報告。',
            'Apple 如何處理這些資料，請見 Apple 的隱私權政策。',
          ],
        ],
        [
          '分享給第三方',
          ['我們不販售你的資料，也不會提供給廣告業者或資料仲介。你寄來的信件由 Google 的 Gmail 服務代為傳送與儲存，伺服器可能位於你所在的國家或地區以外。Google 依其服務條款與隱私權政策保護這些資料，我們認為其保護程度與本政策相同或同等。除此之外，我們不會將你的資料提供給其他第三方。'],
        ],
        [
          '備份、保留與刪除',
          [
            '你存放的內容不會包含在 iCloud 或電腦備份中，更換裝置時不會自動移轉。內容的標題由 iOS 保管，是否納入備份依 iOS 的處理方式而定。「常用」中的內容若未填標題，會以文字或照片中的第一行文字作為標題。App 儲存的暫存檔案，包括尚未載入的分享內容，也已設定為不納入備份。分享通知中的文字或圖片由 iOS 保管，是否納入備份依 iOS 的處理方式而定。語言、外觀等設定與評分視窗的紀錄儲存於裝置上，可能會包含在備份中。',
            '你可以隨時在 App 內刪除小卡。刪除 App 會一併刪除所有小卡，而且無法復原。加密金鑰可能仍保留於裝置的鑰匙圈，但已無可解密的小卡內容。',
            '寄送意見回饋純屬自願，不寄送不影響 App 的任何功能。對於你寄給我們的信件與其中的個人資料，你可以要求查詢或閱覽、取得複製本、補充或更正、停止蒐集、處理或利用，或刪除。請用同一個電子郵件地址來信告知。',
          ],
        ],
      ],
    },
    support: {
      title: '浮映 FloatSight 支援',
      faq: [
        ['如何懸浮剛拍的截圖？', '截圖後打開預覽，點一下分享圖示，再選擇「浮映」。如出現通知，點一下即可開始懸浮。如果分享表單中沒有「浮映」，請點一下「用浮映懸浮」；若未顯示，請先點一下「檢視較多」。'],
        ['分享後沒有看到通知時如何處理？', '開啟睡眠或勿擾模式時，通知不會直接跳出。請到通知中心點一下該通知，或打開浮映，在首頁點一下「開始懸浮」。如未允許通知，可到 iOS「設定」中開啟。'],
        ['分享後，哪些內容會直接懸浮？', '在分享表單選擇「浮映」時，單張 HEIC 或 JPEG 照片會直接懸浮；從「檔案」以浮映開啟的單張圖片也是如此。截圖等 PNG 圖片、多張圖片、文字與網址，以及使用「用浮映懸浮」時，須點一下通知才會開始懸浮。'],
        ['如何一次懸浮多張照片？', '在「照片」中選取最多 6 張照片，點一下分享圖示，選擇「用浮映懸浮」，再點一下出現的通知。'],
        ['無法直接讀取剪貼簿時如何處理？', '浮映會顯示系統的「貼上」按鈕，點一下即可開始懸浮。'],
        ['為什麼顯示「截圖尚未下載」？', '這張截圖的原始檔存放於「iCloud 照片」，浮映不會自行下載。請先在「照片」中開啟該截圖，再試一次。'],
        ['如何加入控制中心？', '需要 iOS 18 以上。打開控制中心，點一下左上角的「+」，再點一下「加入控制項目」，搜尋「浮映」並選擇「懸浮剪貼簿」。'],
        ['如何移動、縮放或關閉懸浮窗？', '拖移可移動位置，兩指張開或捏合可縮放。如要換頁，點一下懸浮窗，再點一下倒轉或快轉按鈕；如要關閉，點一下懸浮窗，再點一下關閉按鈕。'],
        ['懸浮窗遮住畫面時如何處理？', '請將懸浮窗拖移至其他角落，或滑向螢幕左右邊緣暫時收起。'],
        ["浮映會連上網路嗎？", "日常使用不需要網路。懸浮照片、文字與裝置上的影片，以及小卡、保險箱與照片文字辨識，沒有網路也能使用。以下情況需要網路：購買或回復 Pro、贊助、選取只存放於 iCloud 的照片（由 iOS 下載）、寄送意見回饋，以及開啟官網。小卡存放在 App 內，不同步到雲端；浮映沒有自有伺服器，不會上傳你的內容，也不含廣告、不追蹤。"],
        ['保險箱會在什麼時候鎖定？', '離開 App 時會自動鎖定。如要在切換到其他分頁時也鎖定，請到浮映的「設定」，將「自動鎖定」改為「離開保險箱分頁時」。'],
        ['更換 iPhone 後，存放的內容會自動移轉嗎？', '不會。你存放的內容只存在原本的裝置，不會包含在備份中。內容的標題由 iOS 保管，是否納入備份依 iOS 的處理方式而定。「常用」中的內容若未填標題，會以文字或照片中的第一行文字作為標題。換機或刪除 App 前，請先另外保存需要的內容。'],
        ['如何回復已購買的 Pro？', '使用購買時的 Apple 帳號登入 App Store，再到浮映的「設定」點一下「回復購買項目」。購買與回復均需要網路連線。'],
        ['如何申請退款？', '退款由 Apple 處理，請到 reportaproblem.apple.com 提出申請。'],
      ],
    },
  },
  en: {
    operator: ['LeeFoundry is the brand name of an individual developer, not a company. FloatSight is developed and operated by that individual.', '“We” on this page refers to that developer.'],
    page: {
      name: 'FloatSight',
      tagline: 'Keep what you need on top of any app.',
      summary: 'A picture, note or video stays above the app you’re using, so you can fill in a form, check an account number or follow a recipe without switching back and forth.',
      title: 'FloatSight: keep what you need on screen',
      requires: 'iPhone with iOS 17 or later',
      demoLabel: 'A recipe card floating above a shopping list',
      demoHint: 'Try dragging the card',
      demoTitle: 'Shopping list',
      demoItems: ['Tomatoes, 300 g', 'Basil, 1 bunch', 'Garlic'],
      cardTitle: 'Tomato basil spaghetti',
      cardRows: [
        ['Spaghetti', '200 g'],
        ['Tomatoes', '300 g'],
        ['Basil', '1 bunch'],
        ['Garlic', '3 cloves'],
        ['Olive oil', '3 tbsp'],
      ],
      sections: [
        [
          'Float what you have',
          'Use copied text or images, your latest screenshot, photos and videos from your library, or take a photo and crop it. Photos taken in the app aren’t added to your photo library.',
        ],
        [
          'Numbers and long text, easier to read',
          'Long account and card numbers alternate colors every 4 digits to help reduce reading errors. Multiple lines become pages, with Auto-Scroll and Read Digits Aloud.',
        ],
        ['Save what you use often as cards', 'Save a card once, then float it with a tap. Organize cards in groups, and search the text inside photos.'],
        [
          'Protect important cards in the Vault',
          'Card contents are encrypted on your device and can be viewed only after you unlock with Face ID, Touch ID or your passcode. The Vault locks automatically when you leave the app.',
        ],
        ['Start floating quickly', 'Use the share sheet, a Home Screen icon or, on models that have one, the Action button. On iOS 18 or later, you can also add it to Control Center.'],
      ],
      shots: [
        ['floatsight-reminders-en', 'A recipe floating above Reminders'],
        ['floatsight-home-en', 'FloatSight home screen, with options to float the clipboard, a screenshot, text, photos and videos'],
        ['floatsight-quick-en', 'The Quick tab, with cards such as a hotel address and a meeting ID'],
        ['floatsight-vault-en', 'The Vault tab, with cards such as a travel card and a passport number'],
      ],
      assurance: {
        title: "What you save |is stored offline |on your iPhone, \nand FloatSight |doesn’t upload it",
        lead: "Put sensitive content in the Vault to encrypt it, then unlock with Face ID or your iPhone passcode",
        items: [
          "Cards are stored inside the app and aren’t synced to the cloud. FloatSight has no servers of its own and doesn’t upload your content",
          "Without an internet connection, you can still float photos, text, and videos on your device, and use cards, the Vault, and text recognition in photos",
          "Vault content is encrypted with AES-256, and its key stays on this iPhone. Cards in Quick are outside the Vault and don’t have this encryption",
          "Vault card titles may still appear in the Home Screen menu and system search before you unlock; their text and photos don’t",
          "Cards don’t transfer to a new iPhone, so you’ll need to create them again",
        ],
        link: "Read the Privacy Policy",
      },
      planTitle: 'Free and Pro',
      plan: ['Float as often as you like for free, and save 2 cards in Quick and 1 in the Vault.', 'Pro removes the card limits with a one-time purchase.'],
    },
    privacy: {
      title: 'FloatSight Privacy Policy',
      lead: 'FloatSight has no servers of its own, collects no usage data, and doesn’t upload your content. Your cards are stored only on your device, and the app does not send us your photos.',
      sections: [
        [
          'Information we collect',
          [
            'FloatSight requires no account and contains no ads, analytics or tracking tools.',
            'We receive an email only when you choose to send feedback. It includes your message, your email address, the sender name shown on the email and any attachments you add. An email started from the app is filled in with your app version, iOS version and device model, which you can delete before sending. We use this information only to answer you and look into the problem, and keep it only as long as that takes.',
            'In some regions, before you send feedback, the app reminds you that if you are under 18, a parent or guardian should contact us.',
          ],
        ],
        [
          'Information stored on your device',
          [
            'The titles, text, photos and recognized photo text of Vault cards are stored on your device with AES-256 encryption. Text in photos is recognized only on your device. The key is kept in this device’s keychain and does not sync to iCloud. Organizing details such as group names and modification times are not covered by this encryption.',
            'For quick access, card titles and group names are provided to iOS and may appear in the app icon’s menu, system search, Shortcuts and Siri, where they can be seen without unlocking the Vault. A Vault card without a title is given a neutral name that contains none of its content, such as “Finance 1”. When you name a card yourself, do not include card numbers or passwords in the title.',
            'Cards in Quick are not additionally encrypted by the app. They are protected by iOS file protection. If a card in Quick has no title, the first line of its text, or of the text recognized in its photo, is used.',
            'When you float a photo or video, FloatSight creates temporary files on your device. They are protected by iOS and are not covered by Vault encryption.',
            'When you share text, a link, a PNG image such as a screenshot, or several images, or use Float with FloatSight, the content is held temporarily on your device and in the notification, and is not sent over the internet. Once you open FloatSight and it loads, the notification and the pending item are removed, and images are cleared in the same way as the temporary files described below. Dismissing the notification alone does not delete the content held on your device. When you share again, content from the previous share that has not been opened is deleted. If you do not open FloatSight or share again, that content is kept with no time limit.',
            'When you choose FloatSight in the share sheet for a single HEIC or JPEG image, or open a single image in FloatSight from Files, iOS gives FloatSight a copy. The copy is deleted once it is loaded, and the original is not affected. The loaded image is then cleared in the same way as the temporary files described below.',
            'When the floating window of a Vault card closes, its content and temporary files are cleared immediately. If the app stops unexpectedly while a card is floating, the temporary files are cleared the next time it starts. Vault content that is loaded but not floating is cleared after you leave the app. The Vault also locks automatically when you leave the app.',
            'For other content, closing the floating window keeps the content on the Home tab so you can float it again. Its temporary files are deleted when you clear the content, load other content or later restart the app. In a few cases, such as a file created within 2 minutes before the app starts, a file is kept until the next cleanup.',
            'To choose a suitable time to show the App Store rating prompt, FloatSight records on your device how many times you have floated content, on how many days, the date you last did so, and the app version when the prompt was last requested. These records contain none of your content and are not sent to us.',
          ],
        ],
        [
          'Permissions the app asks for',
          [
            [
              'Photos: to get your latest screenshot. You can also pick photos yourself without giving access to your whole library.',
              'Camera: to take a photo to float or save as a card. It is not saved to your photo library.',
              'Face ID: to unlock the Vault. You can also use your passcode, and some models use Touch ID instead. iOS handles the check, and we never receive face, fingerprint or passcode data.',
              'Notifications: to prompt you to open FloatSight and load what you shared when you share text, a link, a PNG image or several images, or use Float with FloatSight. The notification may show a thumbnail of the first image, depending on your iOS notification settings. FloatSight can be used without this permission.',
              'Clipboard: read only when you use a feature that floats the clipboard, or tap the system Paste button. To show the right button icon, the Home tab checks only the type of clipboard content (image, text or link) and does not read it.',
            ],
            'You can turn off access to Photos, Camera, Face ID and Notifications in iOS Settings at any time.',
          ],
        ],
        [
          'Services handled by Apple',
          [
            'Apple’s App Store handles Pro purchases, tips and restoring purchases, and the app checks your purchases with Apple. We do not receive your payment card details.',
            'FloatSight does not download photos from iCloud on its own. If a photo or video you select in the system photo picker is stored in iCloud Photos, iOS may first download it from your iCloud. That transfer is between you and Apple and does not pass through us.',
            'Where required by law, FloatSight requests your age range through iOS, solely to comply with applicable laws. We never receive your date of birth, and your age range is not stored or sent to us or anyone else. FloatSight records only the date of the request on your device. If a request is not completed, it also records the number of failed attempts and the iOS version at the time, to decide when to ask again. These records contain no age information and are set to be excluded from backups. Every feature works the same regardless of age range.',
            'If you have agreed in iOS Settings to share analytics with developers, Apple may give us crash and usage reports.',
            'Apple’s privacy policy explains how Apple handles this information.',
          ],
        ],
        [
          'Sharing with third parties',
          [
            'We do not sell your information or give it to advertisers or data brokers. Emails you send us are delivered and stored by Google’s Gmail service on our behalf, on servers that may be outside your country or region. Google protects this information under its terms and privacy policy, which we consider the same as or equal to the protection described in this policy. We do not share your information with any other third party.',
          ],
        ],
        [
          'Backups, retention and deletion',
          [
            'The content you save is not included in iCloud or computer backups, and does not move to a new device automatically. Titles are held by iOS, which determines whether they are backed up. If you don’t add a title to an item in Quick, the first line of its text, or of the text in its photo, becomes the title. Temporary files saved by the app, including shared content that has not been loaded, are also set to be excluded from backups. Text or images in the sharing notification are held by iOS, which determines whether they are backed up. Settings such as language and appearance, and the records for the rating prompt, are stored on your device and may be included in backups.',
            'You can delete cards in the app at any time. Deleting the app deletes all of its cards, and this cannot be undone. The encryption key may remain in the device’s keychain, but there is no card content left for it to open.',
            'Sending feedback is voluntary, and not sending it does not affect any feature of the app. For the emails you send us and the personal information in them, you can ask us to let you review them, give you a copy, supplement or correct them, stop collecting, processing or using them, or delete them. Write to us from the same address.',
          ],
        ],
      ],
    },
    support: {
      title: 'FloatSight Support',
      faq: [
        [
          'How do I float a screenshot I just took?',
          'Open the preview after taking a screenshot, tap the share icon, then choose FloatSight. If a notification appears, tap it to start floating. If FloatSight isn’t in the share sheet, tap Float with FloatSight. If that isn’t shown, tap View More first.',
        ],
        [
          'I don’t see a notification after sharing. What can I do?',
          'When Sleep or Do Not Disturb is on, notifications don’t pop up. Tap the notification in Notification Center, or open FloatSight and tap Start Floating on the Home tab. If notifications are off, you can allow them in iOS Settings.',
        ],
        ['What floats right away after sharing?', 'When you choose FloatSight in the share sheet, a single HEIC or JPEG photo floats right away. So does a single image you open in FloatSight from Files. PNG images such as screenshots, several images, text, links and anything shared with Float with FloatSight float after you tap the notification.'],
        [
          'How do I float several photos at once?',
          'Select up to 6 photos in Photos, tap the share icon, choose Float with FloatSight, then tap the notification that appears.',
        ],
        ['What if the clipboard can’t be read directly?', 'FloatSight shows the system Paste button. Tap it to start floating.'],
        [
          'Why do I see “Screenshot Not Downloaded”?',
          'The original is stored in iCloud Photos, and FloatSight does not download it on its own. Open the screenshot in Photos first, then try again.',
        ],
        [
          'How do I add it to Control Center?',
          'You need iOS 18 or later. Open Control Center, tap + in the upper left, tap Add a Control, then search for FloatSight and choose Float Clipboard.',
        ],
        [
          'How do I move, resize or close the floating window?',
          'Drag to move it, and pinch to resize it. To change pages, tap the window, then skip back or forward. To close it, tap the window, then tap the close button.',
        ],
        ['The floating window is in the way. What can I do?', 'Drag it to another corner, or swipe it off the left or right edge to tuck it away.'],
        ["Does FloatSight connect to the internet?", "Everyday use doesn’t need a connection. Floating photos, text, and videos on your device, as well as cards, the Vault, and text recognition in photos, all work offline. A connection is needed when you purchase or restore Pro, leave a tip, pick a photo that is stored only in iCloud (iOS downloads it), send feedback, or open our website. Cards are stored inside the app and aren’t synced to the cloud. FloatSight has no servers of its own, doesn’t upload your content, and has no ads and no tracking."],
        [
          'When does the Vault lock?',
          'It locks automatically when you leave the app. To lock it when you switch tabs as well, go to FloatSight’s settings and set Auto-Lock to When Leaving the Vault Tab.',
        ],
        [
          'Will my saved content move to a new iPhone?',
          'No. The content you save exists only on the original device and is not included in backups. Titles are held by iOS, which determines whether they are backed up. If you don’t add a title to an item in Quick, the first line of its text, or of the text in its photo, becomes the title. Save anything you need elsewhere before changing phones or deleting the app.',
        ],
        [
          'I already bought Pro. How do I restore it?',
          'Sign in to the App Store with the Apple Account you bought it with, then tap Restore Purchases in FloatSight’s settings. Buying and restoring require an internet connection.',
        ],
        ['How do I ask for a refund?', 'Apple handles refunds. Request one at reportaproblem.apple.com.'],
      ],
    },
  },
  ja: {
    operator: ['LeeFoundryは個人開発者が使用する名称であり、会社ではありません。FloatSightは同開発者が個人として開発・運営しています。', 'このページの「当方」は同開発者を指します。'],
    page: {
      name: 'FloatSight',
      tagline: '必要な情報を、ほかのアプリの上に表示。',
      summary: '画像、テキスト、ビデオをほかのアプリの上に表示します。フォームへの入力、口座番号の確認、レシピを見ながらの作業でも、アプリを何度も切り替える必要はありません。',
      title: 'FloatSight：必要な情報を画面の上に表示',
      requires: 'iPhone、iOS 17以降',
      demoLabel: '買い物リストの上にレシピのカードが表示されている様子',
      demoHint: 'カードをドラッグしてみてください',
      demoTitle: '買い物リスト',
      demoItems: ['ミニトマト 300 g', 'バジル 1束', 'にんにく'],
      cardTitle: 'トマトとバジルのパスタ',
      cardRows: [['スパゲッティ', '200 g'], ['ミニトマト', '300 g'], ['バジル', '1束'], ['にんにく', '3片'], ['オリーブオイル', '大さじ3']],
      sections: [
        ['さまざまな内容に対応', 'コピーしたテキストや画像、最新のスクリーンショット、写真ライブラリの写真やビデオ、その場で撮影して切り抜いた写真を表示できます。アプリ内で撮影した写真は、写真ライブラリには保存されません。'],
        ['番号も長文も読みやすく', '長い口座番号やカード番号は4桁ごとに色分けして表示され、読み間違いの軽減に役立ちます。複数行のテキストは自動でページ分割され、「自動スクロール」と「数字を読み上げ」も使えます。'],
        ['よく使う情報をカードに保存', '一度保存すれば、次回からはタップするだけでフロート表示できます。カードはグループで整理でき、写真内のテキストも検索できます。'],
        ['大切なカードは保管庫へ', 'カードの内容はデバイス上で暗号化され、Face ID、Touch ID、またはパスコードでロックを解除するまで表示されません。アプリを離れると自動的にロックされます。'],
        ['すばやくフロート表示', '共有シート、ホーム画面のアイコン、アクションボタン（搭載機種のみ）から開始できます。iOS 18以降では、コントロールセンターにも追加できます。'],
      ],
      shots: [
        ['floatsight-reminders-ja', 'リマインダーの上にレシピがフロート表示されている画面'],
        ['floatsight-home-ja', 'FloatSightのホーム画面。クリップボード、スクリーンショット、テキスト、写真、ビデオをフロート表示できます'],
        ['floatsight-quick-ja', '「よく使う」タブ。ホテルの住所やミーティングIDなどのカードが並んでいます'],
        ['floatsight-vault-ja', '「保管庫」タブ。旅行用カードやパスポート番号などのカードが並んでいます'],
      ],
      assurance: {
        title: "保存した内容は|iPhoneに|オフラインで保存。\nFloatSightは|アップロードしません",
        lead: "大切な情報は保管庫に入れて暗号化。Face IDまたはiPhoneのパスコードでロックを解除します",
        items: [
          "カードはアプリ内に保存され、クラウドには同期されません。FloatSightは独自のサーバーを持たず、内容をアップロードしません",
          "インターネット接続がなくても、写真・テキスト・デバイス上のビデオのフロート表示、カード、保管庫、写真内のテキスト認識を利用できます",
          "保管庫の内容はAES-256で暗号化され、鍵はこのiPhoneの中だけに保存されます。「よく使う」のカードは保管庫の外にあり、この暗号化の対象ではありません",
          "保管庫のカードのタイトルは、ロック解除前でもホーム画面のメニューやシステムの検索に表示されることがあります。テキストと写真は表示されません",
          "機種変更時、カードは移行されません。新しいiPhoneで作成し直してください",
        ],
        link: "プライバシーポリシーを読む",
      },
      planTitle: '無料版とPro',
      plan: ['無料版でもフロート表示の回数に制限はありません。「よく使う」に2枚、「保管庫」に1枚のカードを保存できます。', 'Proは買い切りで、カードの枚数制限がなくなります。'],
    },
    privacy: {
      title: 'FloatSight プライバシーポリシー',
      lead: 'FloatSightは独自のサーバーを持たず、利用状況を収集せず、内容をアップロードすることもありません。カードはお使いのデバイスにのみ保存され、アプリが写真を当方に送信することもありません。',
      sections: [
        [
          '当方が収集する情報',
          [
            'FloatSightの利用にアカウント登録は必要ありません。広告、分析ツール、トラッキングツールも含まれていません。',
            'フィードバックを送信した場合に限り、当方はメールの内容、メールアドレス、メールに表示される差出人名、添付ファイルを受け取ります。アプリからメールを作成すると、アプリのバージョン、iOSのバージョン、機種名が本文にあらかじめ入力されます。これらは送信前に削除できます。受け取った情報は、お問い合わせへの返信と対応のためにのみ使用し、対応に必要な期間のみ保管します。',
            '一部の地域では、フィードバックを送信する前に、18歳未満の方は保護者の方からご連絡いただくようアプリがお知らせします。',
          ],
        ],
        [
          'デバイスに保存される情報',
          [
            '「保管庫」のカードのタイトル、テキスト、写真、写真から認識したテキストは、AES-256で暗号化してデバイスに保存されます。写真内の文字認識は、デバイス上でのみ行います。暗号化キーはこのデバイスのキーチェーンに保存され、iCloudには同期されません。グループ名や更新日時などの整理用の情報は、この暗号化の対象外です。',
            'すばやく開けるように、カードのタイトルとグループ名はiOSに提供され、アプリアイコンのメニュー、システムの検索、「ショートカット」、Siriに表示されることがあります。これらは保管庫のロックを解除しなくても表示されます。保管庫のカードにタイトルがない場合は、「金融・カード 1」のように、内容を含まない名前が付きます。ご自身でタイトルを付ける場合は、カード番号やパスワードを含めないでください。',
            '「よく使う」のカードは、アプリによる追加の暗号化は行われず、iOSのファイル保護機能によって保護されます。タイトルがない場合は、テキストまたは写真から認識したテキストの最初の行がタイトルになります。',
            '写真やビデオをフロート表示すると、FloatSightはデバイス上に一時ファイルを作成します。一時ファイルはiOSによって保護されますが、保管庫の暗号化の対象外です。',
            'テキスト、リンク、PNG画像（スクリーンショットなど）、複数の画像を共有した場合、または「FloatSightでフロート表示」を使用した場合、内容はデバイスと通知の中に一時的に保存され、インターネットには送信されません。FloatSightを開いて内容が読み込まれると、通知と読み込み待ちのデータは削除されます。画像は、後述の一時ファイルと同じ方法で削除されます。通知を消去しただけでは、一時的に保存された内容は削除されません。新たに共有すると、前回共有してまだ開いていない内容は削除されます。FloatSightを開かず、新たに共有することもない場合、その内容は期限なく保存されます。',
            '共有シートで「FloatSight」を選んでHEICまたはJPEGの画像を1枚共有した場合や、「ファイル」から画像を1枚FloatSightで開いた場合は、iOSがFloatSightにコピーを渡します。コピーは読み込み後に削除され、元のファイルには影響しません。読み込んだ画像は、後述の一時ファイルと同じ方法で削除されます。',
            '保管庫のカードのフロートウインドウを閉じると、内容と一時ファイルはすぐに消去されます。フロート表示中にアプリが予期せず終了した場合、一時ファイルは次回の起動時に削除されます。読み込み済みでフロート表示していない保管庫の内容は、アプリを離れた後に消去されます。アプリを離れると、保管庫も自動的にロックされます。',
            'その他の内容は、フロートウインドウを閉じてもホームに残り、もう一度フロート表示できます。一時ファイルは、内容を消去したとき、別の内容を読み込んだとき、またはその後アプリを再起動したときに削除されます。起動前の2分以内に作成されたファイルなど、まれに次の削除のタイミングまで残る場合があります。',
            'App Storeの評価画面を適切なタイミングで表示するため、FloatSightはフロート表示した回数、使用した日数、最後にフロート表示した日付、評価画面の表示を最後にリクエストしたときのアプリのバージョンをデバイスに記録します。これらの記録にフロート表示した内容は含まれず、当方に送信されることもありません。',
          ],
        ],
        [
          'アプリが求める許可',
          [
            [
              '写真：最新のスクリーンショットを取得するために使用します。写真ライブラリ全体へのアクセスを許可せずに、ご自身で写真を選択することもできます。',
              'カメラ：フロート表示する内容や、カードとして保存する内容の撮影に使用します。撮影した写真は写真ライブラリには保存されません。',
              'Face ID：保管庫のロック解除に使用します。パスコードも使用でき、一部の機種ではTouch IDを使用します。認証はiOSが行い、当方が顔、指紋、パスコードのデータを取得することはありません。',
              '通知：テキスト、リンク、PNG画像、複数の画像を共有した場合、または「FloatSightでフロート表示」を使用した場合に、FloatSightを開いて内容を読み込むようお知らせするために使用します。iOSの通知設定によっては、1枚目の画像のサムネールが通知に表示されることがあります。通知を許可しなくてもFloatSightを利用できます。',
              'クリップボード：クリップボードをフロート表示する機能を使用したとき、またはシステムの「ペースト」ボタンをタップしたときにのみ、内容を読み取ります。ホームでは、ボタンのアイコンを表示するためにクリップボードの内容の種類（画像、テキスト、リンク）のみを確認し、内容は読み取りません。',
            ],
            '写真、カメラ、Face ID、通知の許可は、iOSの「設定」でいつでもオフにできます。',
          ],
        ],
        [
          'Appleが処理するサービス',
          [
            'Proの購入、開発者への応援（チップ）、購入の復元は、AppleのApp Storeが処理します。アプリは購入状況をAppleに確認します。当方が支払いカードの情報を受け取ることはありません。',
            'FloatSightがiCloudから写真を自動的にダウンロードすることはありません。システムの写真ピッカーで選択した写真やビデオが「iCloud写真」に保存されている場合は、iOSがお使いのiCloudから先にダウンロードすることがあります。この通信はお客様とAppleの間で行われ、当方を経由しません。',
            '法律で義務付けられている地域では、FloatSightがiOSを通じて年齢範囲をリクエストします。これは適用される法令を遵守するためにのみ使用します。当方が生年月日を取得することはなく、年齢範囲を保存したり、当方や第三者に送信したりすることもありません。FloatSightは、リクエストした日付のみをデバイスに記録します。リクエストが完了しなかった場合は、次にリクエストする時期を決めるため、失敗した回数とその時点のiOSのバージョンも記録します。これらの記録に年齢に関する情報は含まれず、バックアップの対象から除外するよう設定されています。年齢範囲にかかわらず、すべての機能を同じように利用できます。',
            'iOSの「設定」でデベロッパとの解析データの共有に同意している場合、Appleから当方に、クラッシュや使用状況に関するレポートが提供されることがあります。',
            'Appleによる情報の取り扱いについては、Appleのプライバシーポリシーをご覧ください。',
          ],
        ],
        [
          '第三者への提供',
          [
            '当方がお客様の情報を販売したり、広告会社やデータブローカーに提供したりすることはありません。お送りいただいたメールは、当方に代わってGoogleのGmailサービスが配信と保管を行います。サーバーは、お住まいの国や地域の外にある場合があります。Googleは、同社の利用規約とプライバシーポリシーに基づいてこれらの情報を保護しており、当方は、その保護の水準が本ポリシーと同じか同等であると考えています。これ以外に、お客様の情報を第三者に提供することはありません。',
          ],
        ],
        [
          'バックアップ、保持、削除',
          [
            '保存した内容は、iCloudやコンピュータのバックアップには含まれず、新しいデバイスに自動的に移行されることもありません。タイトルはiOSが管理しており、バックアップに含まれるかどうかはiOSの処理によって決まります。「よく使う」の内容にタイトルを付けなかった場合は、テキストまたは写真内のテキストの最初の1行がタイトルになります。読み込み前の共有内容を含め、アプリが保存する一時ファイルも、バックアップの対象から除外するよう設定されています。共有時の通知に含まれるテキストや画像はiOSが管理しており、バックアップに含まれるかどうかはiOSの処理によって決まります。言語や外観などの設定と、評価画面に関する記録はデバイスに保存され、バックアップに含まれることがあります。',
            'カードはいつでもアプリ内で削除できます。アプリを削除するとすべてのカードも削除され、元に戻すことはできません。暗号化キーはデバイスのキーチェーンに残ることがありますが、そのキーで復号できるカードの内容は残っていません。',
            'フィードバックの送信は任意です。送信しなくても、アプリの機能には一切影響しません。お送りいただいたメールとそこに含まれる個人情報について、照会や閲覧（開示）、写しの提供、訂正や追加、収集・処理・利用の停止、削除を求めることができます。同じメールアドレスからご連絡ください。',
          ],
        ],
      ],
    },
    support: {
      title: 'FloatSight サポート',
      faq: [
        [
          '撮ったばかりのスクリーンショットをフロート表示するには？',
          'スクリーンショットのプレビューを開いて共有アイコンをタップし、「FloatSight」を選びます。通知が表示されたら、タップするとフロート表示が始まります。共有シートに「FloatSight」がない場合は、「FloatSightでフロート表示」をタップしてください。表示されない場合は、先に「表示を増やす」をタップします。',
        ],
        ['共有した後に通知が表示されません。', '睡眠またはおやすみモードがオンのときは、通知がすぐに表示されません。通知センターで通知をタップするか、FloatSightを開いて、ホームで「フロート開始」をタップしてください。通知を許可していない場合は、iOSの「設定」でオンにできます。'],
        ['共有後、すぐにフロート表示されるのはどの内容ですか？', '共有シートで「FloatSight」を選んだ場合、HEICまたはJPEGの写真1枚はすぐにフロート表示されます。「ファイル」からFloatSightで開いた画像1枚も同様です。スクリーンショットなどのPNG画像、複数の画像、テキスト、リンク、または「FloatSightでフロート表示」を使用した場合は、通知をタップするとフロート表示されます。'],
        ['複数の写真をまとめてフロート表示するには？', '「写真」で写真を6枚まで選択して共有アイコンをタップし、「FloatSightでフロート表示」を選びます。その後、表示された通知をタップしてください。'],
        ['クリップボードを直接読み取れない場合は？', 'システムの「ペースト」ボタンが表示されます。タップするとフロート表示が始まります。'],
        ['「スクリーンショットが未ダウンロードです」と表示されるのはなぜですか？', 'スクリーンショットのオリジナルが「iCloud写真」に保存されており、FloatSightが自動的にダウンロードすることはないためです。先に「写真」でそのスクリーンショットを開いてから、もう一度お試しください。'],
        ['コントロールセンターに追加するには？', 'iOS 18以降が必要です。コントロールセンターを開き、左上の「+」をタップして「コントロールを追加」をタップします。「FloatSight」を検索し、「クリップボードをフロート」を選んでください。'],
        ['フロートウインドウを移動、サイズ変更、または閉じるには？', 'ドラッグで移動、ピンチでサイズを変更できます。ページを切り替えるには、ウインドウをタップしてから、巻き戻しまたは早送りボタンをタップします。閉じるには、ウインドウをタップしてから、閉じるボタンをタップします。'],
        ['フロートウインドウが画面の邪魔になる場合は？', '別の隅にドラッグするか、画面の左右の端にスワイプすると一時的に隠せます。'],
        ["FloatSightはインターネットに接続しますか？", "ふだんの利用に接続は必要ありません。写真・テキスト・デバイス上のビデオのフロート表示、カード、保管庫、写真内のテキスト認識は、オフラインでも使えます。接続が必要になるのは、Proの購入や復元、チップによる支援、iCloudにのみ保存されている写真の選択（iOSがダウンロードします）、フィードバックの送信、公式サイトの表示のときです。カードはアプリ内に保存され、クラウドには同期されません。FloatSightは独自のサーバーを持たず、内容をアップロードしません。広告やトラッキングもありません。"],
        ['保管庫はいつロックされますか？', 'アプリを離れると自動的にロックされます。ほかのタブに切り替えたときにもロックするには、FloatSightの「設定」で「自動ロック」を「保管庫タブを離れたとき」に変更してください。'],
        ['iPhoneを買い替えると、保存した内容は自動的に移行されますか？', 'いいえ。保存した内容は元のデバイスにのみ保存され、バックアップには含まれません。タイトルはiOSが管理しており、バックアップに含まれるかどうかはiOSの処理によって決まります。「よく使う」の内容にタイトルを付けなかった場合は、テキストまたは写真内のテキストの最初の1行がタイトルになります。機種変更やアプリの削除の前に、必要な内容を別の場所に保存してください。'],
        ['購入済みのProを復元するには？', '購入時のApple AccountでApp Storeにサインインし、FloatSightの「設定」で「購入を復元」をタップしてください。購入と復元にはインターネット接続が必要です。'],
        ['返金を申請するには？', '返金はAppleが対応します。reportaproblem.apple.com から申請してください。'],
      ],
    },
  },
};
