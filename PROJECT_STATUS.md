# Medical Analysis Frontend Status — M6LAB

## Project Overview
The **Medical Analysis Project** (Laboratoire d'Analyses Médicales M6LAB — Dr. Jamila OUERTANI spouse GHODBANE) is a **professional showcase website for a medical laboratory**. Currently, **only the frontend repository exists** (located in `front-end-analyse/`). The **backend does not exist** and is not part of the current phase.

---

# V2 — Professional Laboratory Showcase Website

## V2.4.1 — Chatbot Answer Mapping Fix (COMPLETED)

### 1. Objective
Fix intent detection conflicts, eliminate 400ms artificial typing delays for quick questions, prevent duplicate message rendering, and ensure CNAM inquiries strictly output verified convention answers instead of address details.

### 2. Actions Taken & Fixes Implemented
* **Strong Intent System**: Implemented `ChatbotIntent` type (`'medical' | 'cnam' | 'appointment' | 'whatsapp' | 'phone' | 'hours' | 'address' | 'services' | 'unknown'`) with a strict evaluation hierarchy:
  1. `medical` (disclaimers for interpretation, medication, diagnosis)
  2. `cnam` (strict priority over address!)
  3. `appointment`
  4. `whatsapp`
  5. `phone`
  6. `hours`
  7. `address` (removed ambiguous `'ou'` substring match)
  8. `services`
  9. `unknown` (fallback)
* **CNAM Fix**: Clicking *"Êtes-vous conventionné CNAM ?"* or typing *"cnam"* now strictly outputs: *"Oui, M6LAB est conventionné CNAM."*
* **Deterministic Quick Questions**: Bound `quickQuestions` to explicit `QuickQuestionItem` objects containing `intent`, guaranteeing 100% accurate responses without string parsing errors.
* **0-Delay Direct Response**: Removed artificial `setTimeout(..., 400)` delays. User clicks or text submissions trigger immediate bot answers.
* **Single Message Handling**: Fixed event handlers to ensure 1 user message triggers exactly 1 bot response without duplicate pushes.
* **Angular Auto-Scroll**: Implemented `scrollToBottom()` method inside `pushBotMessage()` with safe ViewChild container scrolling.

### 3. Files Modified
* `chatbot.ts` (`src/app/features/landing/sections/chatbot/chatbot.ts`): Updated intent matcher, priority rules, exact CNAM response, and direct response logic.
* `chatbot.html` (`src/app/features/landing/sections/chatbot/chatbot.html`): Bound quick questions loop to `q.text` and added phone action icon.

### 4. Build Verification (V2.4.1)
* **Command**: `npm run build` (`ng build`)
* **Compilation Status**: **SUCCESSFUL** (Code 0, 0 TypeScript/Angular errors).
* **Output Path**: `dist/sakai-ng`
* **Bundle Size**: 799.07 kB total initial bundle.

---

## V2.4 — M6LAB Chatbot (COMPLETED)

* Floating chatbot assistant with centralized laboratory data integration and medical safety disclaimers.

---

## V2.3.1 — Clean Certification Duplication & Clarify News vs Certifications (COMPLETED)

* Cleaned news data and established Certifications as the single source of truth for quality credentials.

---

## V2.2 — Contact & Rendez-vous (M6LAB Integration - COMPLETED)

* Official M6LAB address, phone, WhatsApp (`+216 55 363 223`), Google Rating (`4.6 ★★★★★ 9 avis Google`), grouped daily opening hours, and Reactive Appointment Form.

---

## V2.1 — Real Data Architecture (COMPLETED)

* Centralized laboratory info (`LABORATORY_DATA`), services (`LABORATORY_SERVICES_DATA`), FAQs (`FAQ_DATA`), news (`NEWS_DATA`), and certifications (`CERTIFICATIONS_DATA`).

---

## Technical Stack Summary

* **Framework**: Angular `v21.0.0` (Zoneless change detection)
* **Form Architecture**: Reactive Forms (`FormBuilder`, `FormGroup`, `Validators`)
* **UI Components**: PrimeNG `v21.0.2` (Aura theme)
* **Styling**: Tailwind CSS `v4.1.11` + SCSS
* **Icons**: PrimeIcons `v7.0.0`
