// 一個 App 一個檔案：基本資料，加上各語言的介紹頁、隱私權政策和支援頁內容。
// 還沒有可以公開的畫面截圖，所以 shots 是空的。
export default {
  id: 'cleansnap',
  name: 'CleanSnap',
  email: 'leefoundry2026+cleansnap@gmail.com',
  appStore: '',
  policyDate: '2026-12-25', // 政策生效日（YYYY-MM-DD），政策有變動時更新
  'zh-hant': {
    page: {
      name: '理清照', tagline: '為台灣設計，整理 iPhone 裡的截圖和照片。',
      summary: '認得台灣常見的發票、票券、取貨通知和台股畫面，把可以刪的和該留的分開，由你確認後才刪除。',
      title: '理清照 CleanSnap：為台灣設計的截圖和照片整理工具',
      requires: 'iPhone，iOS 18 以上',
      sections: [
        ['認得台灣常見的截圖', '分類規則依台灣常見的畫面設計，例如電子發票、轉帳和繳費紀錄、高鐵票和電影票、取貨通知，以及台股走勢和報價。'],
        ['發票和票券先幫你保留', '認得出的發票、票券和轉帳紀錄不會列入建議刪除，也可以一次收進「照片」App 的「發票與票券」相簿。'],
        ['取貨通知和聊天由你決定', '可能還會用到的截圖不會直接建議刪除，會依類別排好讓你自己選。分類可能有誤，刪除前請再看一次。'],
        ['也能整理照片和影片', '相似的照片放在一起比較，影片依檔案大小排列，其他照片依月份瀏覽。'],
        ['照片不離開你的 iPhone', '辨識和分類都在手機上完成，不會上傳，也不用帳號。刪除的項目會先移到「最近刪除」，通常可在 30 天內還原。'],
      ],
      shots: [],
      planTitle: '免費版和買斷',
      plan: ['掃描、分類和查看都免費。一開始可以免費刪除 100 張，之後每週一若剩餘不到 20 張，會補滿到 20 張。', '想要不限張數，一次買斷即可，不是訂閱。'],
    },
    privacy: {
      title: '理清照 CleanSnap 隱私權政策',
      lead: '照片和影片都在你的 iPhone 上處理，不會上傳。理清照沒有帳號、伺服器、廣告、分析或追蹤，我們不會收到你的照片，也不會收到分類結果。',
      sections: [
        ['我們收集的資料', [
          '使用理清照不需要帳號。App 不會把你的照片、影片、截圖文字、分類結果或使用紀錄傳給我們。',
          '只有你主動寫信給我們時，我們才會收到信件內容、你的電子郵件地址、信件中顯示的寄件者名稱，以及你加入的附件。這些資料只用來回覆和處理你的問題，並只保留到處理完成所需的時間。',
        ]],
        ['存在裝置上的資料', [
          '理清照用 iPhone 內建的文字辨識和影像比對來分類截圖、找出相似的照片。讀到的文字只用來分類，不會保存。',
          'App 會在手機上保存這些紀錄，讓你下次不用重新掃描：',
          ['照片和影片的系統識別碼、修改日期、截圖分類，以及比對相似照片用的數值。', '影片的檔案大小。影片清單只讀取長度、日期和檔案大小等資訊來排序，不分析畫面和聲音。', '你選擇保留的照片、待刪除清單、看過的月份和 App 設定。', '剩餘的免費刪除張數。'],
          '理清照不會另外複製一份你的照片或影片。',
        ]],
        ['App 會要求的權限', [
          ['照片：用於顯示、分類和刪除照片與影片，以及在你按下按鈕時建立「發票與票券」相簿。你可以只開放部分照片。'],
          '刪除前一定會先請你確認。建立相簿不會搬動或複製照片。',
          '你可以隨時在 iOS「設定」中更改或關閉照片權限。',
        ]],
        ['由 Apple 處理的服務', [
          '購買和恢復購買都由 Apple 的 App Store 處理，App 也會透過 Apple 查詢價格並確認購買紀錄。我們不會取得你的付款卡資料。',
          '理清照不會從 iCloud 下載照片或影片的原檔，只處理已經在手機上的內容。',
          '如果你開啟「iCloud 照片」，在理清照刪除的照片和影片，也會由 Apple 從使用同一個 iCloud 照片圖庫的其他裝置上刪除。',
          '如果你在 iOS 設定中同意與開發者分享分析資料，Apple 可能會提供我們當機和使用狀況的報告。',
          'Apple 如何處理這些資料，請見 Apple 的隱私權政策。',
        ]],
        ['分享給第三方', ['我們不販售你的資料，也不會提供給廣告或數據公司。你寄來的信件由 Google 的 Gmail 服務代為傳送與儲存，Google 依其服務條款與隱私權政策保護這些資料，我們認為其保護程度與本政策相同或同等。除此之外，我們不會將你的資料提供給其他第三方。']],
        ['備份、保留與刪除', [
          '你刪除的照片和影片會先移到「照片」App 的「最近刪除」，通常保留 30 天，這段時間可以還原。如果你自行清空「最近刪除」，就無法復原。',
          '如果你開啟 iCloud 備份或把手機備份到電腦，理清照保存的紀錄可能會包含在你自己的備份裡。我們無法取得這些備份。',
          '在「設定」點一下「清除紀錄」，會清除你選擇保留的紀錄，不會刪除照片。',
          '刪除 App 會刪除上述分類結果和設定，不會刪除你的照片，已建立的「發票與票券」相簿也會留在「照片」App。剩餘的免費張數存在 iOS 的鑰匙圈，刪除 App 後可能仍會保留，讓重新安裝後可以接續計算。',
          '想刪除寄給我們的信件，請用同一個地址來信告知。',
        ]],
      ],
    },
    support: {
      title: '理清照 CleanSnap 支援',
      faq: [
        ['理清照認得哪些截圖？', '理清照專為台灣使用者設計，分類規則依台灣常見的畫面調整，例如電子發票、轉帳和繳費紀錄、高鐵票和電影票、取貨通知、驗證碼、聊天，以及台股走勢和報價。認得出的發票和票券會先保留，取貨通知和聊天由你決定。分類可能有誤，刪除前請再看一次。'],
        ['刪除的照片可以還原嗎？', '可以。刪除的照片和影片會先移到「照片」App 的「最近刪除」，通常保留 30 天。打開「最近刪除」，選取照片後即可還原。清空「最近刪除」後就無法復原。'],
        ['刪除後，為什麼儲存空間沒有增加？', '照片還在「最近刪除」裡時仍會佔用空間。確定不需要後，請到「照片」App 清空「最近刪除」。'],
        ['其他裝置上的照片也會被刪除嗎？', '如果你開啟「iCloud 照片」，使用同一個圖庫的 iPad、Mac 和 iCloud 上的同一張照片也會刪除。'],
        ['截圖分類錯誤怎麼辦？', '分類由手機自動判斷，可能會出錯。理清照不會自行刪除照片，請在確認刪除前檢查「待刪除」清單，並取消想保留的項目。'],
        ['為什麼有些照片讀不清楚，或影片無法播放？', '原檔可能只存在 iCloud，不在這支 iPhone 上。理清照不會下載原檔。你可以先在「照片」App 打開該項目，等它下載完成後，再回到理清照。截圖可以在「讀不清楚的」裡按「重新讀取」。'],
        ['可以只開放部分照片嗎？', '可以，理清照只會整理你開放的照片。若要更改，請到 iOS「設定」中理清照的「照片」權限調整。'],
        ['免費版可以刪除幾張？', '一開始可以免費刪除 100 張，沒有期限。之後每週一凌晨 0 點，若剩餘不到 20 張，會補滿到 20 張，不會累加。影片一部算一張。掃描、分類和查看都免費。一次買斷後不限張數。'],
        ['如何重新檢查已選擇保留的照片？', '請在「設定」的「保留過的照片」點一下「清除紀錄」。這不會刪除照片，只會讓它們重新出現在清單裡。'],
        ['如何恢復購買？', '使用購買時的 Apple 帳號登入 App Store，再到理清照的「設定」點一下「恢復購買」。'],
        ['如何申請退款？', '退款由 Apple 處理，請到 reportaproblem.apple.com 提出申請。'],
      ],
    },
  },
  'en': {
    page: {
      name: 'CleanSnap', tagline: 'Clean up iPhone screenshots and photos. Designed for Taiwan.',
      summary: 'CleanSnap recognizes screenshots common in Taiwan, such as receipts, tickets, pickup notices and stock charts. It separates what you can delete from what to keep, and nothing is deleted until you confirm.',
      title: 'CleanSnap: a screenshot and photo cleaner designed for Taiwan',
      requires: 'iPhone with iOS 18 or later',
      sections: [
        ['Knows screenshots common in Taiwan', 'Sorting is designed around everyday screens in Taiwan, such as e-invoices, transfer and payment records, train and movie tickets, pickup notices and Taiwan stock charts.'],
        ['Receipts and tickets are kept', 'Receipts, tickets and transfer records it recognizes are never suggested for deletion. You can also add receipts and tickets to an album in the Photos app.'],
        ['You decide on the rest', 'Screenshots you may still need, such as pickup notices and chats, are grouped for you to choose. Sorting can make mistakes, so check before you delete.'],
        ['Photos and videos too', 'Compare similar photos side by side, see videos listed by file size, and browse other photos by month.'],
        ['Photos stay on your iPhone', 'Everything is sorted on your iPhone, with no uploads and no account. Deleted items go to Recently Deleted first, where they can usually be restored for 30 days.'],
      ],
      shots: [],
      planTitle: 'Free and one-time purchase',
      plan: ['Scanning, sorting and viewing are free. You start with 100 free deletions. After that, if you have fewer than 20 left, you’re topped back up to 20 every Monday.', 'A one-time purchase removes the limit. It is not a subscription.'],
    },
    privacy: {
      title: 'CleanSnap Privacy Policy',
      lead: 'Your photos and videos are processed on your iPhone and are never uploaded. CleanSnap has no accounts, servers, ads, analytics or tracking. We never receive your photos or how they were sorted.',
      sections: [
        ['Information we collect', [
          'You don’t need an account to use CleanSnap. The app does not send us your photos, videos, text in screenshots, sorting results or usage history.',
          'We only receive an email if you choose to write to us. It includes your message, your email address, the sender name shown on the email and any attachments you add. We use this information only to answer you and look into the problem, and keep it only as long as that takes.',
        ]],
        ['Information stored on your device', [
          'CleanSnap uses the text recognition and image comparison built into iPhone to sort screenshots and find similar photos. The text it reads is used only for sorting and is not saved.',
          'The app keeps these records on your iPhone so it doesn’t have to scan everything again:',
          ['System identifiers and modification dates of photos and videos, screenshot categories, and the numeric values used to compare similar photos.', 'Video file sizes. The video list reads only details such as length, date and file size to sort. It does not analyze picture or sound.', 'Photos you chose to keep, your To Delete list, months you have reviewed and app settings.', 'How many free deletions you have left.'],
          'CleanSnap does not make its own copy of your photos or videos.',
        ]],
        ['Permissions the app asks for', [
          ['Photos: to show, sort and delete photos and videos, and to create a Receipts & Tickets album when you tap the button. You can give access to selected photos only.'],
          'You are always asked to confirm before anything is deleted. Creating the album does not move or duplicate your photos.',
          'You can change or turn off access to Photos in iOS Settings at any time.',
        ]],
        ['Services handled by Apple', [
          'Apple’s App Store handles purchases and restoring purchases, and the app gets the price and checks your purchases with Apple. We do not receive your payment card details.',
          'CleanSnap does not download original photos or videos from iCloud. It works only with what is already on your iPhone.',
          'If you use iCloud Photos, Apple also deletes the photos and videos you delete in CleanSnap from other devices that use the same iCloud Photos library.',
          'If you have agreed in iOS Settings to share analytics with developers, Apple may give us crash and usage reports.',
          'Apple’s privacy policy explains how Apple handles this information.',
        ]],
        ['Sharing with third parties', ['We do not sell your information or give it to advertising or data companies. Emails you send us are delivered and stored by Google’s Gmail service on our behalf. Google protects this information under its terms and privacy policy, which we consider the same as or equal to the protection described in this policy. We do not share your information with any other third party.']],
        ['Backups, retention and deletion', [
          'Photos and videos you delete go to Recently Deleted in the Photos app, where they are usually kept for 30 days and can be restored. If you empty Recently Deleted yourself, they can’t be recovered.',
          'If you use iCloud Backup or back up to a computer, the records CleanSnap keeps may be included in your own backups. We cannot access them.',
          '“Clear Record” in Settings clears the record of photos you chose to keep. It does not delete any photos.',
          'Deleting the app deletes its sorting results and settings. It does not delete your photos, and a Receipts & Tickets album you created stays in the Photos app. The number of free deletions left is stored in the iOS keychain and may remain after you delete the app, so the count continues if you reinstall it.',
          'To have your emails to us deleted, write to us from the same address.',
        ]],
      ],
    },
    support: {
      title: 'CleanSnap Support',
      faq: [
        ['Which screenshots does CleanSnap recognize?', 'CleanSnap is designed for Taiwan. It recognizes common screens such as e-invoices, transfer and payment records, tickets, pickup notices, verification codes, chats and Taiwan stock charts. Receipts and tickets it recognizes are kept, and you decide on pickup notices and chats. Sorting can make mistakes, so check before you delete.'],
        ['Can I restore deleted photos?', 'Yes. Deleted photos and videos go to Recently Deleted in the Photos app, where they are usually kept for 30 days. Open Recently Deleted, select the photos and restore them. Once you empty Recently Deleted, they can’t be recovered.'],
        ['Why didn’t I get any storage back?', 'Photos still take up space while they are in Recently Deleted. When you’re sure you don’t need them, empty Recently Deleted in the Photos app.'],
        ['Are photos deleted from my other devices too?', 'If you use iCloud Photos, the same photos are also deleted from iCloud and from any iPad or Mac that uses the same library.'],
        ['What if a screenshot is sorted incorrectly?', 'Sorting is automatic and can make mistakes. CleanSnap never deletes photos on its own. Check the To Delete list before you confirm, and uncheck anything you want to keep.'],
        ['Why are some photos hard to read, or some videos not playable?', 'The original may be only in iCloud and not on this iPhone. CleanSnap does not download originals. Open the item in the Photos app first, wait for it to download, then come back to CleanSnap. For screenshots, tap Read Again in Hard to Read.'],
        ['Can I give access to selected photos only?', 'Yes. CleanSnap sorts only the photos you share with it. To change this, adjust CleanSnap’s Photos access in iOS Settings.'],
        ['How many photos can I delete for free?', 'You start with 100 free deletions, and they never expire. After that, if you have fewer than 20 left, you’re topped back up to 20 every Monday at midnight. They don’t add up. A video counts as one. Scanning, sorting and viewing are free. A one-time purchase removes the limit.'],
        ['How do I review photos I chose to keep?', 'In Settings, under Photos You Kept, tap Clear Record. No photos are deleted. They just return to your lists.'],
        ['How do I restore my purchase?', 'Sign in to the App Store with the Apple Account you bought it with, then tap Restore Purchase in CleanSnap’s Settings.'],
        ['How do I ask for a refund?', 'Apple handles refunds. Request one at reportaproblem.apple.com.'],
      ],
    },
  },
};
