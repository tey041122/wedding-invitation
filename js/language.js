/**
 * Centralized Bilingual Translation System (Khmer Default & English)
 * Works identically on file:// and https:// (GitHub Pages).
 */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'sk_wedding_lang';

  var translations = {
    kh: {
      brandSubtitle: 'សិរីមង្គលអាពាហ៍ពិពាហ៍',
      navCover: 'ទំព័រក្រប',
      navHome: 'ទំព័រដើម',
      navStory: 'រឿងរ៉ាវស្នេហា',
      navInvitation: 'លិខិតអញ្ជើញ',
      navSchedule: 'កម្មវិធីមង្គលការ',
      navLocation: 'ទីតាំង',
      navGallery: 'រូបភាព',
      navRsvp: 'ការបញ្ជាក់ការចូលរួម',
      navWishes: 'ពាក្យជូនពរ',
      kingdomOfCambodia: 'រាជធានីភ្នំពេញ • ព្រះរាជាណាចក្រកម្ពុជា',

      landingBadge: 'ពិធីមង្គលការប្រពៃណីខ្មែរ • ភ្នំពេញ',
      landingHeading: 'សិរីមង្គល\u200Bអាពាហ៍ពិពាហ៍',
      brideName: 'ខុម សៀវលីន',
      groomName: 'ហ៊ឹង គឹមហេង',
      weddingDateLabel: 'កាលបរិច្ឆេទពិធីពិសាភោជនាហារ',
      weddingDateValue: 'ថ្ងៃអាទិត្យ ទី១៧ ខែមករា ឆ្នាំ២០២៧ • ម៉ោង ៥:០០ ល្ងាច',
      weddingDateShort: '១៧ មករា ២០២៧ • ៥:០០ ល្ងាច',
      entranceButton: 'បើកលិខិតអញ្ជើញ',
      entranceHint: 'សូមចុចដើម្បីទស្សនាលិខិតអញ្ជើញ និងបញ្ជាក់ការចូលរួម',
      gatefoldHint: 'សូមចុចលើត្រាមាស ឬប៊ូតុងដើម្បីបើកបូពណ៌ក្រហម',
      summaryCardKicker: 'កម្មវិធី និងទីតាំង',
      summaryCeremonyLabel: 'MORNING CEREMONY',
      summaryCeremonyTitle: 'ពិធីសិរីមង្គលប្រពៃណីខ្មែរ',
      summaryCeremonyTime: 'ថ្ងៃទី ១៦–១៧ មករា ២០២៧ • ០៦:៣០ ព្រឹក',
      summaryReceptionLabel: 'RECEPTION BANQUET',
      summaryReceptionTitle: 'ពិធីពិសាភោជនាហារពេលល្ងាច',
      summaryReceptionTime: 'ថ្ងៃអាទិត្យ ទី១៧ មករា ២០២៧ • ០៥:០០ ល្ងាច',
      summaryVenueLabel: 'VENUE',
      openFullInviteBtn: 'ចូលទស្សនាធៀបការពេញលេញ',
      viewMapShortBtn: 'ទស្សនាផែនទី',
      rsvpShortBtn: 'RSVP',
      replayCoverBtn: 'បិទបូក្រហម និងទស្សនាម្តងទៀត',
      cardTopKicker: 'លិខិតអញ្ជើញមង្គលការ',
      cardCoupleNames: 'សៀវលីន & គឹមហេង',
      openingInvitation: 'សូមស្វាគមន៍...',

      cdDays: 'ថ្ងៃ',
      cdHours: 'ម៉ោង',
      cdMinutes: 'នាទី',
      cdSeconds: 'វិនាទី',
      countdownPending: 'កម្មវិធីរាប់ថយក្រោយឆ្ពោះទៅកាន់ថ្ងៃមង្គលការរបស់យើងខ្ញុំ',
      countdownActive: 'កំពុងរាប់ថយក្រោយឆ្ពោះទៅកាន់ថ្ងៃអាពាហ៍ពិពាហ៍ (១៧ មករា ២០២៧)',
      countdownPassed: 'ថ្ងៃសិរីមង្គលអាពាហ៍ពិពាហ៍បានមកដល់ហើយ! សូមអរគុណដល់ការចូលរួមអបអរសាទរ។',
      btnConfirmAttendance: 'បញ្ជាក់ការចូលរួម (RSVP)',
      btnViewSchedule: 'ទស្សនាកម្មវិធី',

      storyTitle: 'រឿងរ៉ាវស្នេហារបស់យើង',
      storySubtitle: 'ពីនិស្ស័យដំបូង រហូតដល់ថ្ងៃចងដៃតាមប្រពៃណីខ្មែរ',
      brideRole: 'កូនស្រីនាម • The Bride',
      brideFullDisplay: 'កញ្ញា ខុម សៀវលីន (Khom Seavlin)',
      brideBio: 'បុត្រីរបស់ លោក ហេង សុខុម និង លោកស្រី ចំរើន សៀមហ៊ុំ — ពោរពេញដោយភាពទន់ភ្លន់ ភាពស្មោះត្រង់ និងក្តីស្រឡាញ់ចំពោះគ្រួសារ។',
      groomRole: 'កូនប្រុសនាម • The Groom',
      groomFullDisplay: 'លោក ហ៊ឹង គឹមហេង (Hoeng Kimheng)',
      groomBio: 'បុត្រារបស់ លោក ស សាលី និង លោកស្រី អ៊ុក សុទ្ធី — ពោរពេញដោយការគោរព ទំនួលខុសត្រូវ និងក្តីស្រឡាញ់ដ៏ស្មោះស្ម័គ្រ។',
      storyTag1: 'ឈុតប្រពៃណីមាស • Angkor Wat',
      storyTag2: 'ឈុតសូត្របៃតង • Temple Colonnade',
      storyTag3: 'រ៉ូបអាពាហ៍ពិពាហ៍ • Forever',
      timeline1Tag: 'ជំហានទី ១ • Chapter I',
      timeline1Title: 'ការជួបគ្នាជាលើកដំបូង',
      timeline1Desc: 'និស្ស័យដ៏ស្រស់ស្អាតបាននាំឱ្យយើងទាំងពីរបានស្គាល់គ្នា ចែករំលែកស្នាមញញឹម និងកសាងការយល់ចិត្តគ្នាជារៀងរាល់ថ្ងៃ។',
      timeline2Tag: 'ជំហានទី ២ • Chapter II',
      timeline2Title: 'ការសន្យារួមដំណើរជីវិត',
      timeline2Desc: 'ដោយមានការគាំទ្រ និងពរជ័យពីមាតាបិតាទាំងសងខាង យើងបានសម្រេចចិត្តភ្ជាប់ចំណងស្នេហាដ៏បរិសុទ្ធនេះជាផ្លូវការ។',
      timeline3Tag: 'ជំហានទី ៣ • Chapter III',
      timeline3Title: 'ថ្ងៃទី ១៦–១៧ ខែមករា ឆ្នាំ២០២៧',
      timeline3Desc: 'ថ្ងៃសិរីមង្គលអាពាហ៍ពិពាហ៍តាមប្រពៃណីខ្មែរនៅគេហដ្ឋានខាងស្រី ភូមិព្រែកធំ១ សង្កាត់ក្បាលកោះ ខណ្ឌច្បារអំពៅ រាជធានីភ្នំពេញ។',

      invitationTitle: 'លិខិតគោរពអញ្ជើញ',
      formalHeadingKh: 'សិរីមង្គលអាពាហ៍ពិពាហ៍',
      apologyTitle: 'សេចក្តីសុំអភ័យទោស',
      apologyBody: 'យើងខ្ញុំជាមាតា បិតា កូនប្រុស កូនស្រី សូមមេត្តាអធ្យាស្រ័យ និងអភ័យទោសពីសំណាក់សម្តេច ឯកឧត្តម លោកអ្នកឧកញ៉ា អ្នកឧកញ៉ា ឧកញ៉ា លោកជំទាវ លោក លោកស្រី អ្នកនាង កញ្ញា និងភ្ញៀវកិត្តិយសទាំងអស់ដោយយើងខ្ញុំពុំបានគោរពជូនលិខិតអញ្ជើញដោយផ្ទាល់។ យើងខ្ញុំសង្ឃឹមថាភ្ញៀវកិត្តិយសទាំងអស់នឹងអញ្ជើញចូលរួមក្នុងកម្មវិធីរៀបអាពាហ៍ពិពាហ៍ កូនប្រុស កូនស្រី របស់យើងខ្ញុំជាក់ជាមិនខាន។',
      thankYouTitle: 'សេចក្តីថ្លែងអំណរគុណ',
      thankYouBody: 'យើងខ្ញុំជាមាតា បិតា កូនប្រុស កូនស្រី សូមគោរពថ្លែងអំណរគុណយ៉ាងជ្រាលជ្រៅចំពោះការអញ្ជើញចូលរួមជាអធិបតី និងជាភ្ញៀវកិត្តិយសក្នុងពិធីរៀបអាពាហ៍ពិពាហ៍ កូនប្រុស កូនស្រី របស់យើងខ្ញុំ។ យើងខ្ញុំសូមគោរពជូនពរដល់ភ្ញៀវកិត្តិយសទាំងអស់សូមប្រកបតែសុខភាពល្អមានជ័យជំនះគ្រប់ភារកិច្ច និងមានសុភមង្គលក្នុងក្រុមគ្រួសារជានិច្ចនិរន្តរ៍។',

      scheduleTitle: 'កម្មវិធីអាពាហ៍ពិពាហ៍',
      scheduleSubtitle: 'កម្មវិធីរយៈពេល ២ ថ្ងៃ (ថ្ងៃសៅរ៍ ទី១៦ និង ថ្ងៃអាទិត្យ ទី១៧ ខែមករា ឆ្នាំ២០២៧)',
      scheduleFilterAll: 'ទាំងអស់ (១៣ កម្មវិធី)',
      scheduleFilterDay1: 'ថ្ងៃទី១ • ១៦ មករា',
      scheduleFilterDay2: 'ថ្ងៃទី២ • ១៧ មករា',
      eventDateLabel: 'កាលបរិច្ឆេទ',
      eventTimeLabel: 'ម៉ោង',
      eventLocationLabel: 'ទីតាំង',
      eventMapPending: 'ផែនទីនឹងបើកពេលកំណត់ទីតាំង',
      eventMapOpen: 'បើកផែនទី Google Maps',

      locationTitle: 'ទីតាំងប្រារព្ធពិធី និងទំនាក់ទំនង',
      venueStatusBadge: 'ទីតាំងប្រារព្ធពិធី • Venue & Contacts',
      venueNamePlaceholder: 'គេហដ្ឋានខាងស្រី',
      venueAddressPlaceholder: 'ភូមិព្រែកធំ១ សង្កាត់ក្បាលកោះ ខណ្ឌច្បារអំពៅ រាជធានីភ្នំពេញ',
      directionsBtnPending: 'បង្ហាញផ្លូវ Google Maps',
      directionsBtnReady: 'បើកផែនទី Google Maps ដើម្បីធ្វើដំណើរ',
      hostPhoneHeading: 'លេខម្ចាស់កម្មវិធី (ទំនាក់ទំនង)',
      qrScanTitle: 'ស្កេនទីតាំងកម្មវិធី',
      qrScanHint: 'ស្កេន QR Code ឬចុចប៊ូតុង Google Maps ខាងក្រោម',
      mapPendingTitle: 'ផែនទី Google Maps',
      mapPendingDesc: 'ភូមិព្រែកធំ១ សង្កាត់ក្បាលកោះ ខណ្ឌច្បារអំពៅ រាជធានីភ្នំពេញ',

      galleryTitle: 'កម្រងរូបភាពអនុស្សាវរីយ៍',
      gallerySubtitle: 'សម្រស់ប្រពៃណីខ្មែរ និងភាពរ៉ូមែនទិកសម្រាប់ថ្ងៃពិសេសរបស់ សៀវលីន និង គឹមហេង',
      filterAll: 'ទាំងអស់',
      filterTraditional: 'ឈុតប្រពៃណីខ្មែរ',
      filterModern: 'ឈុតអាពាហ៍ពិពាហ៍',
      filterDetails: 'គ្រឿងមង្គល',
      galCap1: 'ឈុតប្រពៃណីខ្មែរពណ៌មាសនៅមុខប្រាសាទអង្គរវត្ត',
      galCap2: 'កាន់ដៃគ្នាយ៉ាងកក់ក្តៅក្នុងសម្លៀកបំពាក់ប្រពៃណីខ្មែរ',
      galCap3: 'ស្នាមញញឹមពោរពេញដោយក្តីស្រឡាញ់',
      galCap4: 'ឈុតហូលផាមួងបៃតង និងសូត្រប្រាក់នៅថែវប្រាសាទ',
      galCap5: 'ដំណើរកាន់ដៃគ្នាលើស្ពានប្រាសាទបុរាណ',
      galCap6: 'រ៉ូបកូនក្រមុំពណ៌ស និងឈុតអាវធំក្រោមម្លប់ឈើ',
      galCap7: 'ភាពរ៉ូមែនទិកក្រោមពន្លឺថ្ងៃដ៏ស្រស់ស្អាត',
      galCap8: 'សន្យាដើររួមផ្លូវជីវិតជាមួយគ្នាជារៀងរហូត',
      galCap9: 'ជើងពានមាស និងគ្រឿងសក្ការៈប្រពៃណីខ្មែរ',
      galCap10: 'ចិញ្ចៀនមង្គលមាសលើផ្កាឈូក',

      rsvpTitle: 'ការបញ្ជាក់ការចូលរួម',
      rsvpSubtitle: 'សូមមេត្តាបញ្ជាក់វត្តមានរបស់លោកអ្នក ដើម្បីយើងខ្ញុំរៀបចំទទួលស្វាគមន៍យ៉ាងកក់ក្តៅបំផុត។',
      labelGuestName: 'ឈ្មោះពេញរបស់ភ្ញៀវ *',
      placeholderGuestName: 'ឧ. សុខ ចាន់ណា',
      labelPhone: 'លេខទូរស័ព្ទ (ស្រេចចិត្ត)',
      placeholderPhone: '012 345 678',
      labelAttendance: 'ការបញ្ជាក់វត្តមាន *',
      optionAttendYes: 'បាទ/ចាស ខ្ញុំនឹងចូលរួម',
      optionAttendNo: 'សូមអភ័យទោស មិនអាចចូលរួមបាន',
      labelGuestCount: 'ចំនួនភ្ញៀវចូលរួម',
      labelMessage: 'ពាក្យជូនពរ ឬសារផ្ញើជូនគូស្វាមីភរិយា',
      placeholderMessage: 'សូមសរសេរពាក្យជូនពរដ៏ល្អប្រពៃនៅទីនេះ...',
      shareWishLabel: 'បង្ហាញពាក្យជូនពរនេះនៅលើជញ្ជាំងជូនពរ (បន្ទាប់ពីត្រួតពិនិត្យ)',
      submitRsvpBtn: 'ផ្ញើការបញ្ជាក់ការចូលរួម',

      wishesTitle: 'ពាក្យជូនពរពីភ្ញៀវកិត្តិយស',
      wishesSubtitle: 'រាល់ពាក្យជូនពរនឹងត្រូវបង្ហាញបន្ទាប់ពីការអនុម័ត ដើម្បីរក្សាសុវត្ថិភាព និងភាពថ្លៃថ្នូរ។',
      wishFormHeading: 'ផ្ញើពាក្យជូនពរ',
      labelWishName: 'ឈ្មោះរបស់លោកអ្នក *',
      labelWishMessage: 'ពាក្យជូនពរ *',
      submitWishBtn: 'ផ្ញើពាក្យជូនពរ',
      wishesEmpty: 'មិនទាន់មានពាក្យជូនពរដែលបានអនុម័តនៅឡើយទេ។ សូមក្លាយជាអ្នកដំបូងដែលផ្ញើពាក្យជូនពរ!',
      footerThankYou: 'សូមអរគុណដល់សំណាក់ញាតិមិត្ត និងភ្ញៀវកិត្តិយសទាំងអស់ដែលបានផ្តល់កិត្តិយស និងពរជ័យដល់ ហ៊ឹង គឹមហេង និង ខុម សៀវលីន។',

      errNameRequired: 'សូមបញ្ចូលឈ្មោះពេញរបស់លោកអ្នក (យ៉ាងតិច ២ តួអក្សរ)។',
      errPhoneInvalid: 'សូមបញ្ចូលលេខទូរស័ព្ទឱ្យបានត្រឹមត្រូវ (៨–១៥ ខ្ទង់)។',
      errGuestCountInvalid: 'ចំនួនភ្ញៀវត្រូវតែនៅចន្លោះ ១ ដល់ ១០ នាក់។',
      errDuplicateRsvp: 'ឈ្មោះ និងលេខទូរស័ព្ទនេះបានបញ្ជាក់ការចូលរួមរួចហើយ។ សូមអរគុណ!',
      errSpamDetected: 'មិនអាចផ្ញើសារបានទេ។ សូមព្យាយាមម្តងទៀត។',
      errRateLimit: 'សូមរង់ចាំ ៣០ វិនាទី មុនពេលផ្ញើពាក្យជូនពរម្តងទៀត។',
      errWishRequired: 'សូមបញ្ចូលឈ្មោះ និងពាក្យជូនពររបស់លោកអ្នក (យ៉ាងតិច ៣ តួអក្សរ)។',
      errGeneric: 'មានបញ្ហាក្នុងការតភ្ជាប់។ សូមព្យាយាមម្តងទៀតនៅពេលបន្តិចទៀត។',
      successRsvp: 'សូមអរគុណ! ការបញ្ជាក់ការចូលរួមរបស់លោកអ្នកត្រូវបានរក្សាទុកដោយជោគជ័យ។',
      successRsvpDemo: 'សូមអរគុណ! ការបញ្ជាក់របស់លោកអ្នកត្រូវបានកត់ត្រាទុក (របៀបសាកល្បង – សូមភ្ជាប់ Supabase ដើម្បីរក្សាទុកជាអចិន្ត្រៃយ៍)។',
      successWish: 'សូមអរគុណ! ពាក្យជូនពររបស់លោកអ្នកត្រូវបានផ្ញើរួចរាល់ និងកំពុងរង់ចាំការអនុម័ត។',
      successWishDemo: 'សូមអរគុណ! ពាក្យជូនពររបស់លោកអ្នកត្រូវបានទទួល (របៀបសាកល្បង – រង់ចាំការអនុម័ត)។',
    },

    en: {
      brandSubtitle: 'Cambodian Wedding Celebration',
      navCover: 'Cover Page',
      navHome: 'Home',
      navStory: 'Our Story',
      navInvitation: 'Invitation',
      navSchedule: 'Schedule',
      navLocation: 'Location',
      navGallery: 'Gallery',
      navRsvp: 'RSVP',
      navWishes: 'Wishes',
      kingdomOfCambodia: 'Phnom Penh • Kingdom of Cambodia',

      landingBadge: 'Traditional Cambodian Wedding • Phnom Penh',
      landingHeading: 'Traditional Khmer Wedding',
      brideName: 'Khom Seavlin',
      groomName: 'Hoeng Kimheng',
      weddingDateLabel: 'Wedding Reception Date',
      weddingDateValue: 'Sunday, 17th January 2027 • 5:00 PM',
      weddingDateShort: '17 Jan 2027 • 5:00 PM',
      entranceButton: 'Open Wedding Invitation',
      entranceHint: 'Click to explore the full invitation and confirm your attendance',
      gatefoldHint: 'Tap the gold seal or button to untie the red ribbon',
      summaryCardKicker: 'SCHEDULE & VENUE',
      summaryCeremonyLabel: 'MORNING CEREMONY',
      summaryCeremonyTitle: 'Traditional Khmer Wedding Ceremony',
      summaryCeremonyTime: '16–17 Jan 2027 • 06:30 AM',
      summaryReceptionLabel: 'RECEPTION BANQUET',
      summaryReceptionTitle: 'Grand Evening Wedding Banquet',
      summaryReceptionTime: 'Sunday, 17 Jan 2027 • 05:00 PM',
      summaryVenueLabel: 'VENUE',
      openFullInviteBtn: 'Open Full Invitation',
      viewMapShortBtn: 'View Map',
      rsvpShortBtn: 'RSVP',
      replayCoverBtn: 'Close & Replay Ribbon Animation',
      cardTopKicker: 'Wedding Invitation',
      cardCoupleNames: 'Seavlin & Kimheng',
      openingInvitation: 'Welcome...',

      cdDays: 'Days',
      cdHours: 'Hours',
      cdMinutes: 'Minutes',
      cdSeconds: 'Seconds',
      countdownPending: 'Counting down the moments to our sacred celebration',
      countdownActive: 'Counting down to Sunday, 17th January 2027 at 5:00 PM',
      countdownPassed: 'Our wedding day has arrived! Thank you for celebrating with us.',
      btnConfirmAttendance: 'Confirm Attendance (RSVP)',
      btnViewSchedule: 'View Schedule',

      storyTitle: 'Our Love Story',
      storySubtitle: 'From our first cherished meeting to our traditional Cambodian union',
      brideRole: 'The Bride',
      brideFullDisplay: 'Khom Seavlin',
      brideBio: 'Beloved daughter of Mr. Heng Sokhum & Mrs. Cham Roeunseam — graceful, kind-hearted, and devoted to family and timeless Khmer traditions.',
      groomRole: 'The Groom',
      groomFullDisplay: 'Hoeng Kimheng',
      groomBio: 'Beloved son of Mr. Sor Saly & Mrs. Ouk Sothy — respectful, dedicated, and committed to building a lifetime of harmony together.',
      storyTag1: 'Golden Khmer Silk • Angkor Wat',
      storyTag2: 'Emerald Silk • Temple Colonnade',
      storyTag3: 'Wedding Gown • Forever',
      timeline1Tag: 'Chapter I',
      timeline1Title: 'Our First Meeting',
      timeline1Desc: 'Fate brought our paths together, blossoming through shared laughter, kindness, and mutual understanding.',
      timeline2Tag: 'Chapter II',
      timeline2Title: 'Promise of Forever',
      timeline2Desc: 'With the heartfelt blessings of both families, we committed to walk side by side into our future.',
      timeline3Tag: 'Chapter III',
      timeline3Title: '16–17 January 2027',
      timeline3Desc: 'Two joyful days of traditional Cambodian wedding ceremonies held at Prek Thom 1 Village, Sangkat Kbal Koh, Khan Chbar Ampov, Phnom Penh.',

      invitationTitle: 'Wedding Invitation',
      formalHeadingKh: 'Royal Heritage & Sacred Union',
      apologyTitle: 'A Humble Note of Apology',
      apologyBody: 'As parents and couple, we humbly ask for your kind understanding should we be unable to deliver this wedding invitation in person. We sincerely hope for your honorable presence at our wedding celebration.',
      thankYouTitle: 'Heartfelt Gratitude',
      thankYouBody: 'With deepest appreciation, our families thank every distinguished guest for honoring us with your presence and blessings. May you and your family always enjoy radiant health, success, and lasting happiness.',

      scheduleTitle: 'Wedding Schedule',
      scheduleSubtitle: 'Two-day traditional celebration (Saturday 16 & Sunday 17 January 2027)',
      scheduleFilterAll: 'All Ceremonies (13)',
      scheduleFilterDay1: 'Day 1 • Sat 16 Jan',
      scheduleFilterDay2: 'Day 2 • Sun 17 Jan',
      eventDateLabel: 'Date',
      eventTimeLabel: 'Time',
      eventLocationLabel: 'Location',
      eventMapPending: 'Map link available once confirmed',
      eventMapOpen: 'Open in Google Maps',

      locationTitle: 'Wedding Location & Contacts',
      venueStatusBadge: 'Venue & Host Contacts',
      venueNamePlaceholder: "The Bride's Residence",
      venueAddressPlaceholder: 'Prek Thom 1 Village, Sangkat Kbal Koh, Khan Chbar Ampov, Phnom Penh, Cambodia',
      directionsBtnPending: 'Open in Google Maps',
      directionsBtnReady: 'Get Directions on Google Maps',
      hostPhoneHeading: 'Host Contact Numbers',
      qrScanTitle: 'Scan for Venue Map',
      qrScanHint: 'Scan this QR code or tap the Google Maps button',
      mapPendingTitle: 'Google Maps Preview',
      mapPendingDesc: 'Prek Thom 1 Village, Sangkat Kbal Koh, Khan Chbar Ampov, Phnom Penh',

      galleryTitle: 'Wedding Gallery',
      gallerySubtitle: 'Pre-wedding portraits & timeless Cambodian elegance for Seavlin & Kimheng',
      filterAll: 'All',
      filterTraditional: 'Traditional Khmer',
      filterModern: 'Modern Gown',
      filterDetails: 'Details',
      galCap1: 'Golden Khmer traditional silk at Angkor Wat',
      galCap2: 'Hand in hand in royal Khmer silk',
      galCap3: 'Joyful pre-wedding smiles at Angkor Wat',
      galCap4: 'Emerald & silver silk along Angkor colonnade',
      galCap5: 'Walking together on the ancient temple causeway',
      galCap6: 'Classic white gown & tuxedo on the sunlit lawn',
      galCap7: 'Romantic golden hour under Angkor trees',
      galCap8: 'Walking into forever together',
      galCap9: 'Traditional Cambodian golden ceremonial phan',
      galCap10: 'Champagne gold wedding rings on Khmer lotus',

      rsvpTitle: 'RSVP Confirmation',
      rsvpSubtitle: 'Kindly confirm your attendance so we may prepare a warm welcome for you.',
      labelGuestName: 'Guest Full Name *',
      placeholderGuestName: 'e.g. Sok Channa',
      labelPhone: 'Phone Number (Optional)',
      placeholderPhone: '012 345 678',
      labelAttendance: 'Attendance Confirmation *',
      optionAttendYes: 'Yes, I will attend',
      optionAttendNo: 'Sorry, I cannot attend',
      labelGuestCount: 'Number of Guests',
      labelMessage: 'Wishes or Message for the Couple',
      placeholderMessage: 'Share your warm blessings for Hoeng Kimheng & Khom Seavlin...',
      shareWishLabel: 'Share my message on the Guest Wishes wall (subject to approval)',
      submitRsvpBtn: 'Submit RSVP',

      wishesTitle: 'Guest Wishes',
      wishesSubtitle: 'All blessings are reviewed before appearing publicly to keep this space warm and respectful.',
      wishFormHeading: 'Leave a Wedding Wish',
      labelWishName: 'Your Name *',
      labelWishMessage: 'Your Blessing *',
      submitWishBtn: 'Send Wedding Wish',
      wishesEmpty: 'No approved wishes yet. Be the first to share a blessing for Kimheng & Seavlin!',
      footerThankYou: 'With deepest gratitude to our families and honored guests for your love, presence, and blessings for Hoeng Kimheng & Khom Seavlin.',

      errNameRequired: 'Please enter your full name (at least 2 characters).',
      errPhoneInvalid: 'Please enter a valid phone number (8–15 digits).',
      errGuestCountInvalid: 'Number of guests must be between 1 and 10.',
      errDuplicateRsvp: 'An RSVP with this name and contact has already been submitted. Thank you!',
      errSpamDetected: 'Submission could not be processed. Please try again.',
      errRateLimit: 'Please wait 30 seconds before submitting another wish.',
      errWishRequired: 'Please enter both your name and a blessing message (at least 3 characters).',
      errGeneric: 'A connection issue occurred. Please try again shortly.',
      successRsvp: 'Thank you! Your RSVP has been recorded successfully.',
      successRsvpDemo: 'Thank you! Your RSVP has been recorded (Demo mode — connect Supabase for persistent storage).',
      successWish: 'Thank you! Your wedding wish has been submitted and is awaiting approval.',
      successWishDemo: 'Thank you! Your wedding wish was received (Demo mode — awaiting approval).',
    },
  };

  var currentLanguage = 'kh';

  function getCurrentLanguage() {
    return currentLanguage;
  }

  function t(key) {
    if (translations[currentLanguage] && key in translations[currentLanguage]) {
      return translations[currentLanguage][key];
    }
    if (translations.kh && key in translations.kh) {
      return translations.kh[key];
    }
    return key;
  }

  function setLanguage(lang, opts) {
    var persist = !opts || opts.persist !== false;
    var normalized = lang === 'en' ? 'en' : 'kh';
    currentLanguage = normalized;

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, normalized);
      } catch (e) {}
    }

    document.documentElement.lang = normalized === 'kh' ? 'km' : 'en';
    document.body.classList.toggle('lang-kh', normalized === 'kh');
    document.body.classList.toggle('lang-en', normalized === 'en');

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var value = translations[normalized] && translations[normalized][key];
      if (typeof value === 'string') {
        el.textContent = value;
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      var value = translations[normalized] && translations[normalized][key];
      if (typeof value === 'string') {
        el.setAttribute('placeholder', value);
      }
    });

    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      var isMatch = btn.getAttribute('data-lang-btn') === normalized;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });

    global.dispatchEvent(new CustomEvent('wedding:langchange', { detail: { lang: normalized } }));
  }

  function initLanguage() {
    var initial = 'kh';
    var params = new URLSearchParams(global.location.search);
    var urlLang = params.get('lang');

    if (urlLang === 'en' || urlLang === 'kh') {
      initial = urlLang;
    } else {
      try {
        var saved = localStorage.getItem(STORAGE_KEY);
        if (saved === 'en' || saved === 'kh') {
          initial = saved;
        }
      } catch (e) {}
    }

    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLanguage(btn.getAttribute('data-lang-btn'));
      });
    });

    setLanguage(initial, { persist: false });
  }

  global.WeddingApp = global.WeddingApp || {};
  global.WeddingApp.Language = {
    translations: translations,
    getCurrentLanguage: getCurrentLanguage,
    t: t,
    setLanguage: setLanguage,
    initLanguage: initLanguage,
  };
})(window);
