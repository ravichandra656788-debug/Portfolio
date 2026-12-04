# Ravichandra H — Personal Engineering & AI/ML Portfolio

Official personal portfolio website of **Ravichandra H**, B.Tech Artificial Intelligence & Machine Learning undergraduate at **REVA University, Bengaluru** (Expected July 2029).

Built with **React 19**, **TypeScript**, **Vite**, **Express**, **Tailwind CSS v4**, **Lucide React**, and **Motion for React**.

---

## Security & PII Privacy Architecture

- **Zero Client-Side PII Exposure**: Phone numbers, email addresses, and unredacted resume PDFs are never shipped in the client JavaScript bundle, HTML metadata, or public static folders. Public visitors see only masked placeholders (`+91 ••••• •••88` and `u••••••••••8@reva.edu.in`) and a redacted resume summary.
- **Server-Side Recruiter Vault (`server.ts`)**: Direct contact details and `/server_assets/resume.pdf` are protected by a server-verified passcode (`RECRUITER_ACCESS_PASSCODE`), hashed with `scrypt` and compared in constant time (`timingSafeEqual`).
- **Protected Inquiry Relay & Self-Service Data Erasure**: Visitors can submit messages via `POST /api/contact-inquiry` without seeing the owner's email or phone number, and can permanently delete their inquiry at any time using their Reference ID and Deletion Key (`DELETE /api/contact-inquiry/:referenceId`).
- **Git History & Secret Rotation Warning**: Keep `.env` excluded in `.gitignore`. If any secret, API key, or passcode was ever committed to git history previously, rotate that secret or passcode immediately before public deployment.

---

## Environment Variables (`.env.example`)

Configure these variables in the AI Studio Secrets panel or your `.env` file:

- `RECRUITER_ACCESS_PASSCODE`: Server-side passcode required to unlock phone, email, and unredacted resume PDF download. (If left unset in preview, you can claim an initial passcode once via the first-run setup box in the Contact section.)
- `PORTFOLIO_OWNER_EMAIL`: Private owner email address returned only after passcode verification.
- `PORTFOLIO_OWNER_PHONE`: Private owner phone number returned only after passcode verification.

---

## Local Development & Production Build

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start full-stack development server (Port 3000)**:
   ```bash
   npm run dev
   ```

3. **Run production build & typecheck**:
   ```bash
   npm run build
   npm run lint
   ```
