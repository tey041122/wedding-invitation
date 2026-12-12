-- ============================================================================
-- Hoeng Kimheng & Khom Seavlin – Luxury Cambodian Wedding Invitation Database
-- Compatible with Supabase (PostgreSQL 15+)
-- ============================================================================

create extension if not exists "pgcrypto";

-- ============================================================================
-- 1. WEDDING SETTINGS
-- ============================================================================
create table if not exists public.wedding_settings (
  id uuid primary key default gen_random_uuid(),
  bride_name text not null default 'Khom Seavlin',
  bride_name_kh text not null default 'ខុម សៀវលីន',
  groom_name text not null default 'Hoeng Kimheng',
  groom_name_kh text not null default 'ហ៊ឹង គឹមហេង',
  wedding_date timestamptz null default '2027-01-17T17:00:00+07:00',
  wedding_location text not null default 'Prek Thom 1 Village, Sangkat Kbal Koh, Khan Chbar Ampov, Phnom Penh',
  wedding_location_kh text not null default 'គេហដ្ឋានខាងស្រី ភូមិព្រែកធំ១ សង្កាត់ក្បាលកោះ ខណ្ឌច្បារអំពៅ រាជធានីភ្នំពេញ',
  map_url text null default 'https://maps.app.goo.gl/DRu4ZxjGdJqMzjNZ9',
  welcome_message text not null default 'With joyful hearts, we invite you to celebrate the traditional Cambodian wedding of Hoeng Kimheng & Khom Seavlin.',
  welcome_message_kh text not null default 'ដោយក្តីសោមនស្សរីករាយ យើងខ្ញុំសូមគោរពអញ្ជើញភ្ញៀវកិត្តិយសចូលរួមក្នុងពិធីមង្គលការរបស់ ហ៊ឹង គឹមហេង និង ខុម សៀវលីន។',
  updated_at timestamptz not null default now()
);

alter table public.wedding_settings enable row level security;

drop policy if exists "Public can read wedding settings" on public.wedding_settings;
create policy "Public can read wedding settings"
  on public.wedding_settings
  for select
  to anon, authenticated
  using (true);

-- ============================================================================
-- 2. WEDDING EVENTS (2-Day Official Schedule)
-- ============================================================================
create table if not exists public.wedding_events (
  id uuid primary key default gen_random_uuid(),
  day_group text not null default 'day2',
  event_name_kh text not null,
  event_name_en text not null,
  event_date text not null,
  start_time text not null,
  location text not null default 'Prek Thom 1 Village, Sangkat Kbal Koh, Khan Chbar Ampov, Phnom Penh',
  location_kh text not null default 'គេហដ្ឋានខាងស្រី (ក្បាលកោះ)',
  description_kh text not null default '',
  description_en text not null default '',
  map_url text null default 'https://maps.app.goo.gl/DRu4ZxjGdJqMzjNZ9',
  display_order integer not null default 1,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.wedding_events enable row level security;

drop policy if exists "Public can read active wedding events" on public.wedding_events;
create policy "Public can read active wedding events"
  on public.wedding_events
  for select
  to anon, authenticated
  using (is_active = true);

-- ============================================================================
-- 3. RSVP SUBMISSIONS (Write-only for public visitors)
-- ============================================================================
create table if not exists public.rsvp (
  id uuid primary key default gen_random_uuid(),
  guest_name text not null check (char_length(trim(guest_name)) between 2 and 120),
  phone text null check (phone is null or char_length(trim(phone)) <= 30),
  attendance_status text not null check (attendance_status in ('attending', 'not_attending')),
  guest_count integer not null default 1 check (guest_count between 1 and 20),
  message text null check (message is null or char_length(message) <= 800),
  created_at timestamptz not null default now()
);

create unique index if not exists idx_rsvp_unique_guest_contact
  on public.rsvp (
    lower(trim(guest_name)),
    coalesce(regexp_replace(trim(phone), '[^0-9+]', '', 'g'), '')
  );

alter table public.rsvp enable row level security;

drop policy if exists "Public can submit RSVP" on public.rsvp;
create policy "Public can submit RSVP"
  on public.rsvp
  for insert
  to anon, authenticated
  with check (
    attendance_status in ('attending', 'not_attending')
    and guest_count between 1 and 20
    and char_length(trim(guest_name)) between 2 and 120
  );

-- ============================================================================
-- 4. GUEST WISHES (Moderation enabled)
-- ============================================================================
create table if not exists public.guest_wishes (
  id uuid primary key default gen_random_uuid(),
  guest_name text not null check (char_length(trim(guest_name)) between 2 and 120),
  message text not null check (char_length(trim(message)) between 3 and 800),
  approval_status text not null default 'pending' check (approval_status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

create index if not exists idx_guest_wishes_approved_created
  on public.guest_wishes (created_at desc)
  where approval_status = 'approved';

alter table public.guest_wishes enable row level security;

drop policy if exists "Public can read approved wishes" on public.guest_wishes;
create policy "Public can read approved wishes"
  on public.guest_wishes
  for select
  to anon, authenticated
  using (approval_status = 'approved');

drop policy if exists "Public can submit pending wishes" on public.guest_wishes;
create policy "Public can submit pending wishes"
  on public.guest_wishes
  for insert
  to anon, authenticated
  with check (
    approval_status = 'pending'
    and char_length(trim(guest_name)) between 2 and 120
    and char_length(trim(message)) between 3 and 800
  );

-- ============================================================================
-- TRIGGER: Auto-update wedding_settings.updated_at
-- ============================================================================
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_wedding_settings_updated_at on public.wedding_settings;
create trigger trg_wedding_settings_updated_at
  before update on public.wedding_settings
  for each row
  execute function public.handle_updated_at();

-- ============================================================================
-- SEED DATA (Official Details for Hoeng Kimheng & Khom Seavlin)
-- ============================================================================
insert into public.wedding_settings (
  bride_name, bride_name_kh, groom_name, groom_name_kh,
  wedding_date, wedding_location, wedding_location_kh, map_url
)
select
  'Khom Seavlin',
  'ខុម សៀវលីន',
  'Hoeng Kimheng',
  'ហ៊ឹង គឹមហេង',
  '2027-01-17T17:00:00+07:00',
  'Prek Thom 1 Village, Sangkat Kbal Koh, Khan Chbar Ampov, Phnom Penh',
  'គេហដ្ឋានខាងស្រី ភូមិព្រែកធំ១ សង្កាត់ក្បាលកោះ ខណ្ឌច្បារអំពៅ រាជធានីភ្នំពេញ',
  'https://maps.app.goo.gl/DRu4ZxjGdJqMzjNZ9'
where not exists (select 1 from public.wedding_settings);

insert into public.wedding_events (
  day_group, event_name_kh, event_name_en, event_date, start_time,
  location, location_kh, description_kh, description_en, map_url, display_order, is_active
)
select * from (
  values
    ('day1','ពិធីរៀបក្រុងពាលី','Krong Pali Ceremony','ថ្ងៃសៅរ៍ ទី១៦ ខែមករា ឆ្នាំ២០២៧','០៣:០០ រសៀល / 3:00 PM','Prek Thom 1, Kbal Koh, Phnom Penh','គេហដ្ឋានខាងស្រី (ក្បាលកោះ)','ពិធីប្រពៃណីសុំពរជ័យពីព្រះភូមិ និងម្ចាស់ទឹកម្ចាស់ដី។','Traditional Khmer blessing ritual seeking harmony and auspicious protection.','https://maps.app.goo.gl/DRu4ZxjGdJqMzjNZ9',1,true),
    ('day1','ពិធីសូត្រមន្តចម្រើនព្រះបរិត្ត','Monks’ Sacred Chanting','ថ្ងៃសៅរ៍ ទី១៦ ខែមករា ឆ្នាំ២០២៧','០៤:០០ រសៀល / 4:00 PM','Prek Thom 1, Kbal Koh, Phnom Penh','គេហដ្ឋានខាងស្រី (ក្បាលកោះ)','និមន្តព្រះសង្ឃសូត្រមន្តចម្រើនព្រះបរិត្ត ប្រសិទ្ធពរជ័យ។','Buddhist monks chant sacred blessings for peace and prosperity.','https://maps.app.goo.gl/DRu4ZxjGdJqMzjNZ9',2,true),
    ('day1','ពិធីជុំញាតិ និងនាហ្មឺនខ្លា','Family Gathering & Ancestral Rite','ថ្ងៃសៅរ៍ ទី១៦ ខែមករា ឆ្នាំ២០២៧','០៥:០០ ល្ងាច / 5:00 PM','Prek Thom 1, Kbal Koh, Phnom Penh','គេហដ្ឋានខាងស្រី (ក្បាលកោះ)','ជួបជុំសាច់ញាតិទាំងសងខាង និងប្រារព្ធពិធីគោរពដឹងគុណបុព្វការីជន។','Warm gathering of relatives and traditional ancestral tribute.','https://maps.app.goo.gl/DRu4ZxjGdJqMzjNZ9',3,true),
    ('day1','អញ្ជើញភ្ញៀវកិត្តិយសពិសាអាហារពេលល្ងាច','Day 1 Evening Hospitality Dinner','ថ្ងៃសៅរ៍ ទី១៦ ខែមករា ឆ្នាំ២០២៧','០៦:៣០ ល្ងាច / 6:30 PM','Prek Thom 1, Kbal Koh, Phnom Penh','គេហដ្ឋានខាងស្រី (ក្បាលកោះ)','ទទួលស្វាគមន៍សាច់ញាតិ និងភ្ញៀវកិត្តិយសពិសាអាហារពេលល្ងាច។','Welcome dinner for close family and early-arriving guests.','https://maps.app.goo.gl/DRu4ZxjGdJqMzjNZ9',4,true),
    ('day2','ជួបជុំភ្ញៀវកិត្តិយស ដើម្បីរៀបចំពិធីហែជំនូន','Guest Gathering for Morning Procession','ថ្ងៃអាទិត្យ ទី១៧ ខែមករា ឆ្នាំ២០២៧','០៦:៣០ ព្រឹក / 6:30 AM','Prek Thom 1, Kbal Koh, Phnom Penh','គេហដ្ឋានខាងស្រី (ក្បាលកោះ)','ភ្ញៀវកិត្តិយស និងសាច់ញាតិជួបជុំរៀបចំគ្រឿងសក្ការៈ និងក្បួនហែជំនូន។','Guests assemble to prepare the ceremonial gifts and procession.','https://maps.app.goo.gl/DRu4ZxjGdJqMzjNZ9',5,true),
    ('day2','ពិធីហែជំនូន (កំណត់) ចូលរោងជ័យ','Traditional Dowry Procession','ថ្ងៃអាទិត្យ ទី១៧ ខែមករា ឆ្នាំ២០២៧','០៧:០០ ព្រឹក / 7:00 AM','Prek Thom 1, Kbal Koh, Phnom Penh','គេហដ្ឋានខាងស្រី (ក្បាលកោះ)','ក្បួនហែជំនូនរបស់កូនកំលោះចូលរោងជ័យប្រកបដោយភាពអធិកអធម។','Joyful procession of the groom’s family bearing traditional gifts.','https://maps.app.goo.gl/DRu4ZxjGdJqMzjNZ9',6,true),
    ('day2','អញ្ជើញភ្ញៀវកិត្តិយសពិសាអាហារពេលព្រឹក','Morning Breakfast','ថ្ងៃអាទិត្យ ទី១៧ ខែមករា ឆ្នាំ២០២៧','០៧:៣០ ព្រឹក / 7:30 AM','Prek Thom 1, Kbal Koh, Phnom Penh','គេហដ្ឋានខាងស្រី (ក្បាលកោះ)','អញ្ជើញភ្ញៀវកិត្តិយស និងសាច់ញាតិពិសាអាហារពេលព្រឹក។','Traditional Cambodian morning breakfast served to honored guests.','https://maps.app.goo.gl/DRu4ZxjGdJqMzjNZ9',7,true),
    ('day2','ពិធីបំពាក់ចិញ្ចៀន និងពិសាស្លាកំណត់ (ភ្ជាប់ពាក្យស្រី)','Ring Exchange & Betrothal Ceremony','ថ្ងៃអាទិត្យ ទី១៧ ខែមករា ឆ្នាំ២០២៧','០៨:០០ ព្រឹក / 8:00 AM','Prek Thom 1, Kbal Koh, Phnom Penh','គេហដ្ឋានខាងស្រី (ក្បាលកោះ)','ពិធីបំពាក់ចិញ្ចៀនមង្គល និងប្រគល់ស្លាកំណត់ជូនគ្រួសារខាងស្រី។','Exchange of wedding rings and formal acceptance of betel offerings.','https://maps.app.goo.gl/DRu4ZxjGdJqMzjNZ9',8,true),
    ('day2','ពិធីវាស់កាត់ខាន់ស្លា','Khansla Measuring Ceremony','ថ្ងៃអាទិត្យ ទី១៧ ខែមករា ឆ្នាំ២០២៧','០៨:៣០ ព្រឹក / 8:30 AM','Prek Thom 1, Kbal Koh, Phnom Penh','គេហដ្ឋានខាងស្រី (ក្បាលកោះ)','ពិធីរាប់ និងវាស់កាត់ខាន់ស្លា ដើម្បីរៀបចំសែនដូនតា។','Traditional ceremonial counting of sacred offerings before ancestors.','https://maps.app.goo.gl/DRu4ZxjGdJqMzjNZ9',9,true),
    ('day2','ពិធីកាត់សក់បង្កក់សិរី កូនប្រុស-កូនស្រី','Hair Cleansing Blessing Ceremony','ថ្ងៃអាទិត្យ ទី១៧ ខែមករា ឆ្នាំ២០២៧','០៩:០០ ព្រឹក / 9:00 AM','Prek Thom 1, Kbal Koh, Phnom Penh','គេហដ្ឋានខាងស្រី (ក្បាលកោះ)','មាតាបិតា និងចាស់ទុំប្រសិទ្ធពរជ័យ និងកាត់សក់បង្កក់សិរី។','Symbolic hair cleansing ritual blessing the couple’s new life.','https://maps.app.goo.gl/DRu4ZxjGdJqMzjNZ9',10,true),
    ('day2','ពិធីបង្វិលពពិល និងសំពះផ្ទឹមចងដៃ','Popil Passing & Knot-Tying Blessing','ថ្ងៃអាទិត្យ ទី១៧ ខែមករា ឆ្នាំ២០២៧','១១:០០ ព្រឹក / 11:00 AM','Prek Thom 1, Kbal Koh, Phnom Penh','គេហដ្ឋានខាងស្រី (ក្បាលកោះ)','ពិធីបង្វិលពពិល ៧ ជុំ បាចផ្កាស្លា និងចងអំបោះសីមាជូនពរ។','Sevenfold Popil candle blessing and sacred wrist-tying ceremony.','https://maps.app.goo.gl/DRu4ZxjGdJqMzjNZ9',11,true),
    ('day2','អញ្ជើញភ្ញៀវកិត្តិយសពិសាអាហារពេលថ្ងៃត្រង់','Midday Wedding Luncheon','ថ្ងៃអាទិត្យ ទី១៧ ខែមករា ឆ្នាំ២០២៧','១២:០០ ថ្ងៃត្រង់ / 12:00 PM','Prek Thom 1, Kbal Koh, Phnom Penh','គេហដ្ឋានខាងស្រី (ក្បាលកោះ)','អញ្ជើញភ្ញៀវកិត្តិយស និងញាតិមិត្តពិសាអាហារថ្ងៃត្រង់។','Festive midday luncheon celebrating with morning ceremony guests.','https://maps.app.goo.gl/DRu4ZxjGdJqMzjNZ9',12,true),
    ('day2','អញ្ជើញភ្ញៀវកិត្តិយសពិសាអាហារពេលល្ងាច','Grand Evening Wedding Banquet','ថ្ងៃអាទិត្យ ទី១៧ ខែមករា ឆ្នាំ២០២៧','០៥:០០ ល្ងាច / 5:00 PM','Prek Thom 1, Kbal Koh, Phnom Penh','គេហដ្ឋានខាងស្រី (ក្បាលកោះ)','ពិធីពិសាភោជនាហារពេលល្ងាច អបអរសាទរគូស្វាមីភរិយាថ្មី ហ៊ឹង គឹមហេង និង ខុម សៀវលីន។','Grand evening wedding reception honoring Hoeng Kimheng & Khom Seavlin.','https://maps.app.goo.gl/DRu4ZxjGdJqMzjNZ9',13,true)
) as seed(
  day_group, event_name_kh, event_name_en, event_date, start_time,
  location, location_kh, description_kh, description_en, map_url, display_order, is_active
)
where not exists (select 1 from public.wedding_events);
