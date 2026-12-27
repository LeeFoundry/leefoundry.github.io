// 一個 App 一個檔案：基本資料，加上各語言的介紹頁、隱私權政策和支援頁內容。
export default {
  id: 'floatcalc',
  name: 'FloatCalc',
  email: 'leefoundry2026+floatcalc@gmail.com',
  appStore: '',
  policyDate: '2026-12-26', // 政策生效日（YYYY-MM-DD），政策有變動時更新
  logoIn: ['zh-hant'], // 用手寫字標的語言，圖檔是 assets/img/logo-<id>.svg
  'zh-hant': {
    page: {
      name: '浮點', tagline: '點一下圖片上的數字，即可加入計算。',
      summary: '收據、帳單和報價單與計算機顯示在同一畫面，無須記憶或重新輸入數字。',
      title: '浮點 FloatCalc：點圖片上的數字來計算',
      requires: 'iPhone，iOS 17 以上',
      demoLabel: '可以點選金額的收據', demoHint: '點一下金額，加入或移除',
      demoTitle: '晚餐收據', demoItems: [['拉麵', 380], ['餃子', 120], ['炒飯', 220], ['烏龍茶', 60]], demoTotal: '合計',
      sections: [
        ['支援常用的圖片與檔案', '截圖、照片、PDF、文字檔或剪貼簿都可以。PDF 一次最多加入 10 頁。'],
        ['清楚標示已計算的數字', '加入的數字會標上順序。再點一下就移除，不用從頭重算。'],
        ['不確定的數字由你確認', '不確定的數字會標示「待確認」，供你檢查與修改。辨識結果可能有誤，請再次核對重要金額。'],
        ['可查詢與修改計算紀錄', '每次計算都留有步驟，可以搜尋、修改數字再重算。'],
      ],
      shots: [
        ['floatcalc-photo-zh-hant', '點選收據上的 380 和 120，下方計算機顯示合計 500'],
        ['floatcalc-home-zh-hant', '浮點首頁，上方選擇圖片或檔案，下方是計算機'],
      ],
      planTitle: '免費版和 Pro',
      plan: ['計算機和計算歷史免費。免費版每天可載入 1 次新的圖片、PDF 或文字（加入第一個數字才算一次），並保留最新 1 份草稿。', 'Pro 不限每天次數，最多保留 20 份草稿，並提供更多主題和按鍵手感，一次買斷。'],
    },
    privacy: {
      title: '浮點 FloatCalc 隱私權政策',
      operator: 'LeeFoundry 由個人開發者營運。',
      lead: '圖片辨識和計算都在手機上完成，沒有伺服器、廣告、分析或追蹤。照片、算式和歷史存在你的裝置裡，我們不會收到。如果你開啟 iCloud 備份或把手機備份到電腦，這些內容可能會包含在你自己的備份裡。',
      sections: [
        ['我們收集的資料', [
          '使用浮點不需要帳號。App 不會把你的圖片、計算或使用紀錄傳給我們。',
          '只有你主動寄出意見回饋時，我們才會收到信件內容、你的電子郵件地址、信件中顯示的寄件者名稱，以及你加入的附件。從 App 寫信時，內文會預先填入 App 版本、iOS 版本和機型，你可以在寄出前刪除。這些資料只用來回覆和處理你的問題，並只保留到處理完成所需的時間。',
        ]],
        ['存在裝置上的資料', [
          '加入圖片、PDF 或文字時，浮點會在 App 內另存一份圖片，並保存辨識出的數字與其所在行的文字、算式、結果和標題，讓你之後可以繼續計算。',
          '從分享表單傳送至浮點的內容，會先儲存在手機上，開啟浮點後才會載入。載入後，暫存的分享檔案會刪除，內容則另存為草稿。尚未載入的內容會保留在首頁，你可以載入或刪除，最多保留 20 個。',
          '數字辨識在裝置上進行。有密碼的 PDF 只在開啟時使用你輸入的密碼，不會保存。開啟後另存的圖片不受該密碼保護。',
          '這些資料由 iOS 保護，浮點沒有另外加密。',
        ]],
        ['App 會要求的權限', [
          ['照片：用於取得最新截圖。你也可以自行選取照片，無須開放整個相簿。', '相機：用於拍攝要計算的內容。照片不會寫入系統相簿。', '剪貼簿：僅在你使用貼上或「計算剪貼簿」功能時讀取內容。'],
          '你可以隨時在 iOS「設定」中關閉照片和相機權限。',
          'iOS 18 以上，離開 App 時可能會在動態島或鎖定畫面顯示合計和草稿標題，標題可能取自圖片中的文字。你可以在浮點的設定中關閉。',
        ]],
        ['由 Apple 處理的服務', [
          '購買 Pro、小費和恢復購買都由 Apple 的 App Store 處理，App 也會透過 Apple 確認購買紀錄。我們不會取得你的付款卡資料。',
          '取得最新截圖時，浮點不會從 iCloud 下載原檔。如果你自己從相簿選的照片只存在「iCloud 照片」，iOS 可能會先從你的 iCloud 下載。這是你和 Apple 之間的傳輸，不會經過我們。',
          '如果你在 iOS 設定中同意與開發者分享分析資料，Apple 可能會提供我們當機和使用狀況的報告。',
          'Apple 如何處理這些資料，請見 Apple 的隱私權政策。',
        ]],
        ['分享給第三方', ['我們不販售你的資料，也不會提供給廣告或數據公司。你寄來的信件由 Google 的 Gmail 服務代為傳送與儲存，伺服器可能位於你所在的國家或地區以外。Google 依其服務條款與隱私權政策保護這些資料，我們認為其保護程度與本政策相同或同等。除此之外，我們不會將你的資料提供給其他第三方。']],
        ['備份、保留與刪除', [
          '如果你開啟 iCloud 備份或把手機備份到電腦，照片、算式、歷史和尚未載入的分享內容可能會包含在你自己的備份裡。iCloud 備份存放在你的 Apple 帳號，我們無法取得。',
          '免費版保留 1 份照片草稿，Pro 最多保留 20 份。達到上限後載入新照片時，浮點會先請你確認。確認後，最舊的照片草稿和使用該照片數字的計算會一起刪除，其他計算會保留在「歷史」中。',
          '「設定」中的「清除所有草稿與圖片」會刪除所有照片草稿及其計算紀錄、首頁計算機目前的內容，以及尚未載入的分享內容。未搭配照片的計算紀錄會保留。',
          '從首頁開啟「歷史紀錄」頁面，點一下「清除歷史紀錄」，會刪除歷史中的所有計算紀錄與照片草稿。計算機為還原而保存的先前步驟也會一併刪除。計算機上正在顯示的算式會保留，須使用「清除所有草稿與圖片」清除。從計算機開啟的歷史中，「清除歷史紀錄」只會清除目前這份草稿的紀錄與先前步驟。',
          '你也可以在歷史中個別刪除。刪除單筆計算不會刪除其照片草稿，照片草稿須另外刪除。該筆計算的步驟也可能仍保存在裝置上，使用「清除歷史紀錄」即可一併刪除。以上刪除均無法復原。',
          '刪除 App 會刪除裝置上的所有浮點資料。備份中的資料須另外刪除。',
          '寄送意見回饋純屬自願，不寄送不影響 App 的任何功能。對於你寄給我們的信件與其中的個人資料，你可以要求查詢或閱覽、取得複製本、補充或更正、停止蒐集、處理或利用，或刪除。請用同一個電子郵件地址來信告知。',
        ]],
      ],
    },
    support: {
      title: '浮點 FloatCalc 支援',
      faq: [
        ['數字辨識錯誤時如何修正？', '按住圖片上的數字，選擇「改數字」並輸入正確金額，結果會重新計算。'],
        ['如何移除誤選的數字？', '再點一下同一個數字，就會從計算中移除。'],
        ['PDF 最多可加入幾頁？', '一次最多 10 頁。頁數較多時，浮點會請你選擇要加入的頁面。'],
        ['為什麼今天無法再加入圖片？', '免費版每天可以載入 1 次新的圖片、PDF 或文字，加入第一個數字才算一次；只打開來看、沒有加入數字，不會用掉次數。再次打開已保留的草稿也不占用次數，計算機可以繼續使用。'],
        ['如何刪除圖片和計算？', '若要刪除照片草稿及其計算，請在「設定」點一下「清除所有草稿與圖片」。若要刪除歷史中的所有計算紀錄與照片草稿，請從首頁開啟「歷史紀錄」頁面，點一下「清除歷史紀錄」。計算機上正在顯示的算式會保留，若要一併清除，請再使用「清除所有草稿與圖片」。在歷史中只刪除單筆計算時，該筆的步驟可能仍保存在裝置上，使用「清除歷史紀錄」即可一併刪除。刪除後無法復原。'],
        ['如何恢復已購買的 Pro？', '使用購買時的 Apple 帳號登入 App Store，再打開升級 Pro 的畫面，點一下「恢復購買」。'],
        ['如何申請退款？', '退款由 Apple 處理，請到 reportaproblem.apple.com 提出申請。'],
      ],
    },
  },
  'en': {
    page: {
      name: 'FloatCalc', tagline: 'Tap a number in a picture to add it up.',
      summary: 'Your receipt, bill or quote stays on screen with the calculator below it. There’s nothing to memorize and nothing to retype.',
      title: 'FloatCalc: tap numbers in a picture to calculate',
      requires: 'iPhone with iOS 17 or later',
      demoLabel: 'A receipt with amounts you can tap', demoHint: 'Tap an amount to add or remove it',
      demoTitle: 'Dinner receipt', demoItems: [['Ramen', 380], ['Dumplings', 120], ['Fried rice', 220], ['Oolong tea', 60]], demoTotal: 'Total',
      sections: [
        ['Start with the file you have', 'Use a screenshot, photo, PDF, text file or the clipboard. You can add up to 10 PDF pages at a time.'],
        ['See what you’ve already counted', 'Each number you add is marked in order. Tap it again to take it out, without starting over.'],
        ['It asks when a number is unclear', 'Uncertain numbers are flagged for you to check or correct. Recognition can make mistakes, so check important amounts yourself.'],
        ['Find a calculation later', 'Every calculation keeps its steps. Search for one, correct a number and it recalculates.'],
      ],
      shots: [
        ['floatcalc-photo-en', '380 and 120 tapped on a receipt, with the calculator below showing 500'],
        ['floatcalc-home-en', 'FloatCalc home screen, with picture and file options above a calculator'],
      ],
      planTitle: 'Free and Pro',
      plan: ['The calculator and history are free. You can import 1 new picture, PDF, or text a day (it counts when you add its first number) and keep your latest draft.', 'Pro removes the daily limit, keeps up to 20 drafts and adds more themes and key feels, with a one-time purchase.'],
    },
    privacy: {
      title: 'FloatCalc Privacy Policy',
      operator: 'LeeFoundry is run by an individual developer.',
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
        ['Sharing with third parties', ['We do not sell your information or give it to advertising or data companies. Emails you send us are delivered and stored by Google’s Gmail service on our behalf, on servers that may be outside your country or region. Google protects this information under its terms and privacy policy, which we consider the same as or equal to the protection described in this policy. We do not share your information with any other third party.']],
        ['Backups, retention and deletion', [
          'If you use iCloud Backup or back up to a computer, your photos, calculations, history and shared content that has not been loaded may be included in your own backups. iCloud backups are stored in your Apple Account, and we cannot access them.',
          'The free version keeps 1 photo draft, and Pro keeps up to 20. When you load a new photo at the limit, FloatCalc asks you to confirm first. If you confirm, the oldest photo draft is deleted along with calculations that use numbers from that photo. Other calculations stay in History.',
          '“Clear All Drafts & Photos” in Settings deletes all photo drafts and their calculations, what is currently on the Home calculator, and shared content that has not been loaded. Calculations made without a photo are kept.',
          'On the History page opened from the Home screen, “Clear History” deletes all calculations in History and all photo drafts. It also deletes the earlier steps saved to restore the calculator. The calculation currently shown on the calculator is kept. Use “Clear All Drafts & Photos” to clear it. In the History panel opened from the calculator, “Clear History” clears only the current draft’s history and earlier steps.',
          'You can also delete items one by one in History. Deleting a single calculation does not delete its photo draft, which has to be deleted separately. The steps of that calculation may also remain saved on your device. “Clear History” deletes them. None of these deletions can be undone.',
          'Deleting the app deletes all FloatCalc data on the device. Data in backups has to be deleted separately.',
          'Sending feedback is voluntary, and not sending it does not affect any feature of the app. For the emails you send us and the personal information in them, you can ask us to let you review them, give you a copy, supplement or correct them, stop collecting, processing or using them, or delete them. Write to us from the same address.',
        ]],
      ],
    },
    support: {
      title: 'FloatCalc Support',
      faq: [
        ['What if a number was read incorrectly?', 'Touch and hold the number in the picture, choose Edit Number and enter the right amount. The result is recalculated.'],
        ['I tapped the wrong number. What now?', 'Tap the same number again to take it out of the calculation.'],
        ['How many PDF pages can I add?', 'Up to 10 at a time. If the file has more, FloatCalc asks which pages to add.'],
        ['Why can’t I add another picture today?', 'The free version lets you import 1 new picture, PDF, or text a day. It counts only when you add its first number, so just opening it to look doesn’t use it up. Opening a draft you’ve kept doesn’t count either, and the calculator still works.'],
        ['How do I delete pictures and calculations?', 'To delete photo drafts and their calculations, tap Clear All Drafts & Photos in Settings. To delete all calculations in History and all photo drafts, tap Clear History on the History page opened from the Home screen. The calculation currently shown on the calculator is kept. To clear it as well, also use Clear All Drafts & Photos. If you delete a single calculation in History, its steps may remain saved on your device. Clear History deletes them. This cannot be undone.'],
        ['I already bought Pro. How do I restore it?', 'Sign in to the App Store with the Apple Account you bought it with, open the Pro upgrade screen and tap Restore Purchases.'],
        ['How do I ask for a refund?', 'Apple handles refunds. Request one at reportaproblem.apple.com.'],
      ],
    },
  },
  ja: {
    page: {
      name: 'FloatCalc', tagline: '画像の数字をタップして、そのまま計算。',
      summary: 'レシート、請求書、見積書を電卓と同じ画面に表示します。数字を覚えたり、入力し直したりする必要はありません。',
      title: 'FloatCalc：画像の数字をタップして計算',
      requires: 'iPhone、iOS 17以降',
      demoLabel: '金額をタップできるレシート', demoHint: '金額をタップして追加・取り消し',
      demoTitle: '夕食のレシート', demoItems: [['ラーメン', 980], ['餃子', 420], ['チャーハン', 850], ['ウーロン茶', 300]], demoTotal: '合計',
      sections: [
        ['お手元の画像やファイルから', 'スクリーンショット、写真、PDF、テキストファイル、クリップボードに対応しています。PDFは一度に10ページまで追加できます。'],
        ['追加した数字がひと目でわかる', '追加した数字には順番が表示されます。もう一度タップすると取り消せるので、最初から計算し直す必要はありません。'],
        ['読み取りが不確かな数字はお知らせ', '読み間違いの可能性がある数字には「?」が付き、確認や修正ができます。認識結果は正確でない場合があるため、重要な金額は必ずご確認ください。'],
        ['計算の履歴を検索・編集', '計算の手順は履歴に残ります。検索したり、数字を編集して計算し直したりできます。'],
      ],
      shots: [], // 日文畫面還沒有截圖
      planTitle: '無料版とPro',
      plan: ['電卓と計算履歴は無料で使えます。無料版で新しく読み込めるのは、画像、PDF、テキストを合わせて1日1回です（最初の数字を追加した時点で1回と数えます）。下書きは最新の1件を保存できます。', 'Proは買い切りです。1日の回数制限がなくなり、下書きを20件まで保存できるほか、テーマとキーの感触の種類も増えます。'],
    },
    privacy: {
      title: 'FloatCalc プライバシーポリシー',
      operator: 'LeeFoundryは個人開発者が運営しています。',
      lead: '数字の認識と計算はデバイス上で行います。サーバー、広告、分析ツール、トラッキングはありません。写真、計算、履歴はお使いのデバイスに保存され、当方が受け取ることはありません。iCloudバックアップやコンピュータへのバックアップを使用している場合、これらの内容がご自身のバックアップに含まれることがあります。',
      sections: [
        ['当方が収集する情報', [
          'FloatCalcの利用にアカウント登録は必要ありません。アプリが画像、計算、利用履歴を当方に送信することはありません。',
          'フィードバックを送信した場合に限り、当方はメールの内容、メールアドレス、メールに表示される差出人名、添付ファイルを受け取ります。アプリからメールを作成すると、アプリのバージョン、iOSのバージョン、機種名が本文にあらかじめ入力されます。これらは送信前に削除できます。受け取った情報は、お問い合わせへの返信と対応のためにのみ使用し、対応に必要な期間のみ保管します。',
        ]],
        ['デバイスに保存される情報', [
          '画像、PDF、テキストを追加すると、FloatCalcは後から計算を続けられるように、アプリ内に画像としてコピーを保存します。認識した数字とその行のテキスト、計算式、結果、タイトルも保存します。',
          '共有シートからFloatCalcに送った内容は、まずデバイスに保存され、FloatCalcを開くまで読み込まれません。読み込みが完了すると、一時的に保存された共有ファイルは削除され、内容は下書きとして保存されます。まだ読み込んでいない内容はホームに残り、読み込むか削除するかを選べます。保存されるのは20件までです。',
          '数字の認識はデバイス上で行います。パスワードで保護されたPDFのパスワードは、ファイルを開くためにのみ使用し、保存しません。開いた後に保存される画像は、そのパスワードでは保護されません。',
          'これらの情報はiOSによって保護されます。FloatCalcによる追加の暗号化は行っていません。',
        ]],
        ['アプリが求める許可', [
          ['写真：最新のスクリーンショットを取得するために使用します。写真ライブラリ全体へのアクセスを許可せずに、ご自身で写真を選択することもできます。', 'カメラ：計算する内容の撮影に使用します。撮影した写真は写真ライブラリには保存されません。', 'クリップボード：ペーストするとき、または「クリップボードを計算」を使用するときにのみ、内容を読み取ります。'],
          '写真とカメラの許可は、iOSの「設定」でいつでもオフにできます。',
          'iOS 18以降では、アプリを離れたときに、Dynamic Islandまたはロック画面に合計と下書きのタイトルが表示されることがあります。タイトルには画像内のテキストが使われることがあります。この表示はFloatCalcの「設定」でオフにできます。',
        ]],
        ['Appleが処理するサービス', [
          'Proの購入、開発者への応援（チップ）、購入の復元は、AppleのApp Storeが処理します。アプリは購入状況をAppleに確認します。当方が支払いカードの情報を受け取ることはありません。',
          '最新のスクリーンショットを取得するときに、FloatCalcがiCloudからオリジナルをダウンロードすることはありません。ご自身で選択した写真が「iCloud写真」にのみ保存されている場合は、iOSがお使いのiCloudから先にダウンロードすることがあります。この通信はお客様とAppleの間で行われ、当方を経由しません。',
          'iOSの「設定」でデベロッパとの解析データの共有に同意している場合、Appleから当方に、クラッシュや使用状況に関するレポートが提供されることがあります。',
          'Appleによる情報の取り扱いについては、Appleのプライバシーポリシーをご覧ください。',
        ]],
        ['第三者への提供', ['当方がお客様の情報を販売したり、広告会社やデータ事業者に提供したりすることはありません。お送りいただいたメールは、当方に代わってGoogleのGmailサービスが配信と保管を行います。サーバーは、お住まいの国や地域の外にある場合があります。Googleは、同社の利用規約とプライバシーポリシーに基づいてこれらの情報を保護しており、当方は、その保護の水準が本ポリシーと同じか同等であると考えています。これ以外に、お客様の情報を第三者に提供することはありません。']],
        ['バックアップ、保持、削除', [
          'iCloudバックアップやコンピュータへのバックアップを使用している場合、写真、計算、履歴、まだ読み込んでいない共有内容が、ご自身のバックアップに含まれることがあります。iCloudバックアップはお客様のApple Accountに保存され、当方がアクセスすることはできません。',
          '写真の下書きは、無料版では1件、Proでは20件まで保存されます。上限に達した状態で新しい写真を読み込むと、FloatCalcが先に確認を求めます。読み込みを確定すると、最も古い写真の下書きと、その写真の数字を使った計算が削除されます。その他の計算は「履歴」に残ります。',
          '「設定」の「すべての下書きと写真を消去」を使用すると、すべての写真の下書きとその計算、ホームの電卓の現在の内容、まだ読み込んでいない共有内容が削除されます。写真を使わない計算の履歴は残ります。',
          'ホームから「履歴」ページを開いて「履歴を消去」をタップすると、履歴にあるすべての計算と、すべての写真の下書きが削除されます。電卓を元に戻すために保存された以前の手順も削除されます。電卓に表示中の計算は残ります。消去するには「すべての下書きと写真を消去」を使用してください。電卓から開いた履歴の「履歴を消去」では、現在の下書きの履歴と以前の手順だけが消去されます。',
          '履歴から個別に削除することもできます。計算を1件削除しても、その写真の下書きは削除されないため、別に削除する必要があります。削除した計算の手順がデバイスに残ることもありますが、「履歴を消去」を使用すると削除されます。いずれの削除も、元に戻すことはできません。',
          'アプリを削除すると、デバイス上のFloatCalcのデータはすべて削除されます。バックアップ内のデータは、別に削除する必要があります。',
          'フィードバックの送信は任意です。送信しなくても、アプリの機能には一切影響しません。お送りいただいたメールとそこに含まれる個人情報について、照会や閲覧（開示）、写しの提供、訂正や追加、収集・処理・利用の停止、削除を求めることができます。同じメールアドレスからご連絡ください。',
        ]],
      ],
    },
    support: {
      title: 'FloatCalc サポート',
      faq: [
        ['数字が正しく読み取られなかった場合は？', '画像の数字を長押しして「編集」を選び、正しい金額を入力してください。結果は自動で再計算されます。'],
        ['間違えて追加した数字を取り消すには？', '同じ数字をもう一度タップすると、追加が取り消され、計算から除かれます。'],
        ['PDFは何ページまで追加できますか？', '一度に10ページまでです。それより多い場合は、追加するページを選択できます。'],
        ['今日はもう画像を追加できないのはなぜですか？', '無料版で新しく読み込めるのは、画像、PDF、テキストを合わせて1日1回です。最初の数字を追加した時点で1回と数えるため、開いて見るだけなら回数は減りません。保存済みの下書きを開く場合も回数には含まれず、電卓は引き続き使えます。'],
        ['画像と計算を削除するには？', '写真の下書きとその計算を削除するには、「設定」で「すべての下書きと写真を消去」をタップします。履歴にあるすべての計算と、すべての写真の下書きを削除するには、ホームから「履歴」ページを開き、「履歴を消去」をタップします。電卓に表示中の計算は残ります。あわせて消去するには、「すべての下書きと写真を消去」も使用してください。履歴で計算を1件だけ削除した場合、その手順がデバイスに残ることがありますが、「履歴を消去」を使用すると削除されます。削除すると元に戻すことはできません。'],
        ['購入済みのProを復元するには？', '購入時のApple AccountでApp Storeにサインインし、Proのアップグレード画面を開いて「購入を復元」をタップしてください。'],
        ['返金を申請するには？', '返金はAppleが対応します。reportaproblem.apple.com から申請してください。'],
      ],
    },
  },
};
