/**
 * Centralized Wedding & Backend Configuration
 * Works identically on file:// (local preview) and https:// (GitHub Pages).
 */
(function (global) {
  'use strict';

  global.WeddingApp = global.WeddingApp || {};
  global.WeddingApp.CONFIG = {
    couple: {
      brideEn: 'Khom Seavlin',
      brideShortEn: 'Seavlin',
      brideKh: 'ខុម សៀវលីន',
      groomEn: 'Hoeng Kimheng',
      groomShortEn: 'Kimheng',
      groomKh: 'ហ៊ឹង គឹមហេង',
      monogram: 'S & K',
    },

    parents: {
      groomFatherKh: 'លោក ស សាលី',
      groomMotherKh: 'លោកស្រី អ៊ុក សុទ្ធី',
      groomFatherEn: 'MR. SOR SALY',
      groomMotherEn: 'MRS. OUK SOTHY',
      brideFatherKh: 'លោក ហេង សុខុម',
      brideMotherKh: 'លោកស្រី ចំរើន សៀមហ៊ុំ',
      brideFatherEn: 'MR. HENG SOKHUM',
      brideMotherEn: 'MRS. CHAM ROEUNSEAM',
    },

    // Confirmed wedding ceremony reception: Sunday, 17 January 2027 at 5:00 PM (ICT +07:00)
    weddingDateISO: '2027-01-17T17:00:00+07:00',

    dateDisplay: {
      kh: 'ថ្ងៃអាទិត្យ ទី១៧ ខែមករា ឆ្នាំ២០២៧ • ម៉ោង ៥:០០ ល្ងាច',
      en: 'Sunday, 17th January 2027 • 5:00 PM',
      shortKh: '១៧ មករា ២០២៧ • ៥:០០ ល្ងាច',
      shortEn: '17 Jan 2027 • 5:00 PM',
      lunarKh: 'ត្រូវនឹងថ្ងៃ ១០កើត ខែបុស្ស ឆ្នាំមមី អដ្ឋស័ក ព.ស.២៥៧០',
    },

    venue: {
      isConfirmed: true,
      nameKh: 'គេហដ្ឋានខាងស្រី',
      nameEn: "The Bride's Residence",
      addressKh: 'ភូមិព្រែកធំ១ សង្កាត់ក្បាលកោះ ខណ្ឌច្បារអំពៅ រាជធានីភ្នំពេញ',
      addressEn: 'Prek Thom 1 Village, Sangkat Kbal Koh, Khan Chbar Ampov, Phnom Penh, Cambodia',
      googleMapsUrl: 'https://maps.app.goo.gl/DRu4ZxjGdJqMzjNZ9',
      googleMapsEmbedUrl:
        'https://maps.google.com/maps?q=Prek%20Thom%201%2C%20Sangkat%20Kbal%20Koh%2C%20Khan%20Chbar%20Ampov%2C%20Phnom%20Penh&t=&z=14&ie=UTF8&iwloc=&output=embed',
      qrImage: 'assets/images/location-qr.png',
    },

    hostContacts: [
      { display: '086 58 22 17', tel: '+85586582217' },
      { display: '096 60 59 459', tel: '+855966059459' },
      { display: '089 59 47 49', tel: '+85589594749' },
    ],

    defaultEvents: [
      // Day 1: Saturday, 16 January 2027
      {
        id: 'd1-1',
        day_group: 'day1',
        event_name_kh: 'ពិធីរៀបក្រុងពាលី',
        event_name_en: 'Krong Pali Ceremony (Earth Deity Offering)',
        event_date: { kh: 'ថ្ងៃសៅរ៍ ទី១៦ ខែមករា ឆ្នាំ២០២៧', en: 'Saturday, 16 Jan 2027' },
        start_time: { kh: 'ម៉ោង ០៣:០០ រសៀល', en: '3:00 PM' },
        location: { kh: 'គេហដ្ឋានខាងស្រី (ក្បាលកោះ)', en: "Bride's Residence (Kbal Koh)" },
        description_kh: 'ពិធីប្រពៃណីសុំពរជ័យពីព្រះភូមិ និងម្ចាស់ទឹកម្ចាស់ដី មុនចាប់ផ្តើមពិធីមង្គលការ។',
        description_en: 'Traditional Khmer blessing ritual seeking harmony and auspicious protection.',
        map_url: 'https://maps.app.goo.gl/DRu4ZxjGdJqMzjNZ9',
      },
      {
        id: 'd1-2',
        day_group: 'day1',
        event_name_kh: 'ពិធីសូត្រមន្តចម្រើនព្រះបរិត្ត',
        event_name_en: 'Monks’ Sacred Chanting & Blessing',
        event_date: { kh: 'ថ្ងៃសៅរ៍ ទី១៦ ខែមករា ឆ្នាំ២០២៧', en: 'Saturday, 16 Jan 2027' },
        start_time: { kh: 'ម៉ោង ០៤:០០ រសៀល', en: '4:00 PM' },
        location: { kh: 'គេហដ្ឋានខាងស្រី (ក្បាលកោះ)', en: "Bride's Residence (Kbal Koh)" },
        description_kh: 'និមន្តព្រះសង្ឃសូត្រមន្តចម្រើនព្រះបរិត្ត ប្រសិទ្ធពរជ័យដល់គូស្វាមីភរិយា និងក្រុមគ្រួសារ។',
        description_en: 'Buddhist monks chant sacred blessings for peace, longevity, and prosperity.',
        map_url: 'https://maps.app.goo.gl/DRu4ZxjGdJqMzjNZ9',
      },
      {
        id: 'd1-3',
        day_group: 'day1',
        event_name_kh: 'ពិធីជុំញាតិ និងនាហ្មឺនខ្លា',
        event_name_en: 'Family Gathering & Ancestral Rite',
        event_date: { kh: 'ថ្ងៃសៅរ៍ ទី១៦ ខែមករា ឆ្នាំ២០២៧', en: 'Saturday, 16 Jan 2027' },
        start_time: { kh: 'ម៉ោង ០៥:០០ ល្ងាច', en: '5:00 PM' },
        location: { kh: 'គេហដ្ឋានខាងស្រី (ក្បាលកោះ)', en: "Bride's Residence (Kbal Koh)" },
        description_kh: 'ជួបជុំសាច់ញាតិទាំងសងខាង និងប្រារព្ធពិធីគោរពដឹងគុណដល់បុព្វការីជន។',
        description_en: 'Warm gathering of relatives and traditional ceremonial tribute to elders and ancestors.',
        map_url: 'https://maps.app.goo.gl/DRu4ZxjGdJqMzjNZ9',
      },
      {
        id: 'd1-4',
        day_group: 'day1',
        event_name_kh: 'អញ្ជើញភ្ញៀវកិត្តិយសពិសាអាហារពេលល្ងាច',
        event_name_en: 'Day 1 Evening Hospitality Dinner',
        event_date: { kh: 'ថ្ងៃសៅរ៍ ទី១៦ ខែមករា ឆ្នាំ២០២៧', en: 'Saturday, 16 Jan 2027' },
        start_time: { kh: 'ម៉ោង ០៦:៣០ ល្ងាច', en: '6:30 PM' },
        location: { kh: 'គេហដ្ឋានខាងស្រី (ក្បាលកោះ)', en: "Bride's Residence (Kbal Koh)" },
        description_kh: 'ទទួលស្វាគមន៍សាច់ញាតិ និងភ្ញៀវកិត្តិយសពិសាអាហារពេលល្ងាចជួបជុំគ្នា។',
        description_en: 'Welcome dinner for close family, relatives, and early-arriving guests.',
        map_url: 'https://maps.app.goo.gl/DRu4ZxjGdJqMzjNZ9',
      },

      // Day 2: Sunday, 17 January 2027
      {
        id: 'd2-1',
        day_group: 'day2',
        event_name_kh: 'ជួបជុំភ្ញៀវកិត្តិយស ដើម្បីរៀបចំពិធីហែជំនូន',
        event_name_en: 'Guest Gathering for Morning Procession',
        event_date: { kh: 'ថ្ងៃអាទិត្យ ទី១៧ ខែមករា ឆ្នាំ២០២៧', en: 'Sunday, 17 Jan 2027' },
        start_time: { kh: 'ម៉ោង ០៦:៣០ នាទីព្រឹក', en: '6:30 AM' },
        location: { kh: 'គេហដ្ឋានខាងស្រី (ក្បាលកោះ)', en: "Bride's Residence (Kbal Koh)" },
        description_kh: 'ភ្ញៀវកិត្តិយស និងសាច់ញាតិជួបជុំរៀបចំគ្រឿងសក្ការៈ និងក្បួនហែជំនូន។',
        description_en: 'Guests assemble to prepare the ceremonial gifts and traditional procession.',
        map_url: 'https://maps.app.goo.gl/DRu4ZxjGdJqMzjNZ9',
      },
      {
        id: 'd2-2',
        day_group: 'day2',
        event_name_kh: 'ពិធីហែជំនូន (កំណត់) ចូលរោងជ័យ',
        event_name_en: 'Traditional Dowry Procession (Hae Chomnoon)',
        event_date: { kh: 'ថ្ងៃអាទិត្យ ទី១៧ ខែមករា ឆ្នាំ២០២៧', en: 'Sunday, 17 Jan 2027' },
        start_time: { kh: 'ម៉ោង ០៧:០០ នាទីព្រឹក', en: '7:00 AM' },
        location: { kh: 'គេហដ្ឋានខាងស្រី (ក្បាលកោះ)', en: "Bride's Residence (Kbal Koh)" },
        description_kh: 'ក្បួនហែជំនូនរបស់កូនកំលោះចូលរោងជ័យប្រកបដោយភាពអធិកអធម និងភ្លេងប្រពៃណី។',
        description_en: 'Joyful procession of the groom’s family bearing traditional gifts with Khmer music.',
        map_url: 'https://maps.app.goo.gl/DRu4ZxjGdJqMzjNZ9',
      },
      {
        id: 'd2-3',
        day_group: 'day2',
        event_name_kh: 'អញ្ជើញភ្ញៀវកិត្តិយសពិសាអាហារពេលព្រឹក',
        event_name_en: 'Morning Breakfast for Honored Guests',
        event_date: { kh: 'ថ្ងៃអាទិត្យ ទី១៧ ខែមករា ឆ្នាំ២០២៧', en: 'Sunday, 17 Jan 2027' },
        start_time: { kh: 'ម៉ោង ០៧:៣០ នាទីព្រឹក', en: '7:30 AM' },
        location: { kh: 'គេហដ្ឋានខាងស្រី (ក្បាលកោះ)', en: "Bride's Residence (Kbal Koh)" },
        description_kh: 'អញ្ជើញភ្ញៀវកិត្តិយស និងសាច់ញាតិពិសាអាហារពេលព្រឹកដ៏កក់ក្តៅ។',
        description_en: 'Traditional Cambodian morning breakfast served to honored guests and family.',
        map_url: 'https://maps.app.goo.gl/DRu4ZxjGdJqMzjNZ9',
      },
      {
        id: 'd2-4',
        day_group: 'day2',
        event_name_kh: 'ពិធីបំពាក់ចិញ្ចៀន និងពិសាស្លាកំណត់ (ភ្ជាប់ពាក្យស្រី)',
        event_name_en: 'Ring Exchange & Betrothal Betel Ceremony',
        event_date: { kh: 'ថ្ងៃអាទិត្យ ទី១៧ ខែមករា ឆ្នាំ២០២៧', en: 'Sunday, 17 Jan 2027' },
        start_time: { kh: 'ម៉ោង ០៨:០០ នាទីព្រឹក', en: '8:00 AM' },
        location: { kh: 'គេហដ្ឋានខាងស្រី (ក្បាលកោះ)', en: "Bride's Residence (Kbal Koh)" },
        description_kh: 'ពិធីបំពាក់ចិញ្ចៀនមង្គល និងប្រគល់ស្លាកំណត់ជូនគ្រួសារខាងកូនស្រី។',
        description_en: 'Exchange of wedding rings and formal acceptance of ceremonial betel offerings.',
        map_url: 'https://maps.app.goo.gl/DRu4ZxjGdJqMzjNZ9',
      },
      {
        id: 'd2-5',
        day_group: 'day2',
        event_name_kh: 'ពិធីវាស់កាត់ខាន់ស្លា',
        event_name_en: 'Traditional Khansla Measuring Ceremony',
        event_date: { kh: 'ថ្ងៃអាទិត្យ ទី១៧ ខែមករា ឆ្នាំ២០២៧', en: 'Sunday, 17 Jan 2027' },
        start_time: { kh: 'ម៉ោង ០៨:៣០ នាទីព្រឹក', en: '8:30 AM' },
        location: { kh: 'គេហដ្ឋានខាងស្រី (ក្បាលកោះ)', en: "Bride's Residence (Kbal Koh)" },
        description_kh: 'ពិធីរាប់ និងវាស់កាត់ខាន់ស្លា ដើម្បីរៀបចំសែនដូនតា និងភ្ជាប់និស្ស័យគូស្វាមីភរិយា។',
        description_en: 'Traditional ceremonial inspection and counting of sacred offerings before ancestors.',
        map_url: 'https://maps.app.goo.gl/DRu4ZxjGdJqMzjNZ9',
      },
      {
        id: 'd2-6',
        day_group: 'day2',
        event_name_kh: 'ពិធីកាត់សក់បង្កក់សិរី កូនប្រុស-កូនស្រី',
        event_name_en: 'Hair Cleansing & Blessing Ceremony',
        event_date: { kh: 'ថ្ងៃអាទិត្យ ទី១៧ ខែមករា ឆ្នាំ២០២៧', en: 'Sunday, 17 Jan 2027' },
        start_time: { kh: 'ម៉ោង ០៩:០០ នាទីព្រឹក', en: '9:00 AM' },
        location: { kh: 'គេហដ្ឋានខាងស្រី (ក្បាលកោះ)', en: "Bride's Residence (Kbal Koh)" },
        description_kh: 'មាតាបិតា និងចាស់ទុំប្រសិទ្ធពរជ័យ និងកាត់សក់បង្កក់សិរីជូនកូនប្រុស និងកូនស្រី។',
        description_en: 'Symbolic hair cleansing ritual by parents and elders blessing the couple’s new life.',
        map_url: 'https://maps.app.goo.gl/DRu4ZxjGdJqMzjNZ9',
      },
      {
        id: 'd2-7',
        day_group: 'day2',
        event_name_kh: 'ពិធីបង្វិលពពិល និងសំពះផ្ទឹមចងដៃ',
        event_name_en: 'Popil Candle Passing & Knot-Tying Blessing',
        event_date: { kh: 'ថ្ងៃអាទិត្យ ទី១៧ ខែមករា ឆ្នាំ២០២៧', en: 'Sunday, 17 Jan 2027' },
        start_time: { kh: 'ម៉ោង ១១:០០ នាទីព្រឹក', en: '11:00 AM' },
        location: { kh: 'គេហដ្ឋានខាងស្រី (ក្បាលកោះ)', en: "Bride's Residence (Kbal Koh)" },
        description_kh: 'ពិធីបង្វិលពពិល ៧ ជុំ បាចផ្កាស្លា និងចងអំបោះសីមាជូនពរគូស្វាមីភរិយាថ្មី។',
        description_en: 'Sevenfold Popil candle blessing, palm-flower tossing, and sacred wrist-tying ceremony.',
        map_url: 'https://maps.app.goo.gl/DRu4ZxjGdJqMzjNZ9',
      },
      {
        id: 'd2-8',
        day_group: 'day2',
        event_name_kh: 'អញ្ជើញភ្ញៀវកិត្តិយសពិសាអាហារពេលថ្ងៃត្រង់',
        event_name_en: 'Midday Wedding Luncheon',
        event_date: { kh: 'ថ្ងៃអាទិត្យ ទី១៧ ខែមករា ឆ្នាំ២០២៧', en: 'Sunday, 17 Jan 2027' },
        start_time: { kh: 'ម៉ោង ១២:០០ ថ្ងៃត្រង់', en: '12:00 PM' },
        location: { kh: 'គេហដ្ឋានខាងស្រី (ក្បាលកោះ)', en: "Bride's Residence (Kbal Koh)" },
        description_kh: 'អញ្ជើញភ្ញៀវកិត្តិយស និងញាតិមិត្តពិសាអាហារថ្ងៃត្រង់អបអរសាទរពិធីពេលព្រឹក។',
        description_en: 'Festive midday luncheon celebrating with family and morning ceremony guests.',
        map_url: 'https://maps.app.goo.gl/DRu4ZxjGdJqMzjNZ9',
      },
      {
        id: 'd2-9',
        day_group: 'day2',
        event_name_kh: 'អញ្ជើញភ្ញៀវកិត្តិយសពិសាអាហារពេលល្ងាច',
        event_name_en: 'Grand Evening Wedding Banquet & Reception',
        event_date: { kh: 'ថ្ងៃអាទិត្យ ទី១៧ ខែមករា ឆ្នាំ២០២៧', en: 'Sunday, 17 Jan 2027' },
        start_time: { kh: 'ម៉ោង ០៥:០០ ល្ងាច', en: '5:00 PM' },
        location: { kh: 'គេហដ្ឋានខាងស្រី (ភូមិព្រែកធំ១ ក្បាលកោះ)', en: "Bride's Residence, Prek Thom 1, Kbal Koh" },
        description_kh: 'ពិធីពិសាភោជនាហារពេលល្ងាច ជួបជុំភ្ញៀវកិត្តិយស អបអរសាទរគូស្វាមីភរិយាថ្មី ហ៊ឹង គឹមហេង និង ខុម សៀវលីន។',
        description_en: 'Grand evening reception & dinner honoring Hoeng Kimheng & Khom Seavlin.',
        map_url: 'https://maps.app.goo.gl/DRu4ZxjGdJqMzjNZ9',
      },
    ],

    // Music Configuration:
    // Option A (YouTube): Paste any YouTube URL or 11-char Video ID (works on https:// / GitHub Pages).
    //   Example: youtubeVideoId: 'https://www.youtube.com/watch?v=2Vv-BfVoq4g'
    // Option B (Local MP3): Place `assets/audio/perfect.mp3` in the folder.
    // Fallback: Gentle 6/8 wedding chime plays automatically if neither is available.
    youtubeVideoId: '',
    audioSrc: 'assets/audio/perfect.mp3',

    // Supabase Public Client Credentials (SAFE for frontend when RLS is enabled)
    supabase: {
      url: '',
      anonKey: '',
    },
  };
})(window);
