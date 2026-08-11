# Komrade Plug — Product & Engineering Plan

> Living document. Update this as scope shifts — it's the single place to see
> what's shipped, what's next, and what would make comrades open this app
> every day instead of scrolling a WhatsApp group.

---

## 1. The problem, stated plainly

Events at Kenyan campuses are announced in scattered WhatsApp groups, class
group chats, and Instagram stories. None of these reach everyone:

- You're not in every group for your campus.
- Group chats bury event posts under unrelated chatter within hours.
- There's no way to tell if an event is actually worth going to before you're
  already at the gate.
- Organizers have no idea how many people actually intend to show up.

**Komrade Plug's bet:** one canonical, always-current feed per campus, with
enough social proof (Plug Score) and low-friction sharing (WhatsApp one-tap)
that posting *here first* beats posting in five WhatsApp groups.

That only works if comrades have a reason to open the app on a random Tuesday,
not just the week of a big bash. Section 4 is about that.

---

## 2. Where we are right now

**Built and working:**
- Fastify + Prisma + PostgreSQL + Redis API, layered `routes → controller →
  service → repository` per module (`users`, `events`, `rsvp`, `campuses`,
  `uploads`, `follows`, `organisations`, `push`, `notifications`)
- Signup/login/JWT auth, campus-scoped signup, refresh-token rotation
  (backend done; frontend now wired up)
- Event create + list + detail, campus feed filtering, Plug Score calculation
  and recalculation on RSVP/share
- RSVP toggle ("Niko Hii") with optimistic UI
- WhatsApp one-tap share
- Redis caching on feed/detail/campus-list with invalidation on writes
- Next.js 14 frontend: landing, login/signup, campus feed, explore campuses,
  event detail, post-event form, profile shell
- Client-side auth guards + working refresh-token flow (fixed this session)
- **Push notifications**: web-push/VAPID backend, PWA manifest + service
  worker, subscribe/unsubscribe UI on profile
- **Organizer follow pages**: follow an individual organiser *or* a
  club/society page ("Organisation" — v1 is deliberately thin: single
  creator/admin, no membership roles). Posting an event as yourself or as a
  club you run notifies your followers via push, best-effort

**Known gaps (tracked, not yet built):**
- No edit/delete on events, no ownership checks on events (organisations *do*
  have an ownership check — only the creator can post as one)
- No attendee list endpoint
- No Trending endpoint — the homepage links to a page that doesn't exist
- Explore shows **fake, random** event counts per campus instead of real ones
- No "Happening Now" banner, no filter bar on the feed
- Upload endpoint doesn't validate file MIME type (size only)
- `packages/types` is an empty placeholder; enums are duplicated between
  Prisma, API schemas, and the `WekaEventForm` dropdown lists
- No README docs at root/api/web despite the manifesto requiring them
- `FollowButton` always renders as "not following" on load — there's no
  optionalAuth-powered endpoint yet to tell the frontend whether the current
  user already follows the organiser/org being viewed (same pre-existing
  limitation as `RsvpButton`'s hardcoded `isAttending={false}`)
- No organizer analytics, no payments, no daily digest / leaderboard — all
  deliberately deferred past this pass
- Manifest icon is a placeholder SVG "K" mark — needs real designed PNG icons
  at multiple sizes (and an iOS apple-touch-icon) before shipping

---

## 3. Engineering roadmap (closing the gaps)

Sequenced so each phase ships something usable on its own.

### Phase 1 — ✅ Done
Fixed signup password validation bug, wired the refresh-token flow end to
end, added auth guards on protected pages.

### Push notifications + organizer follow pages — ✅ Done
Built ahead of the phase order below because these two are the actual
distribution mechanism the whole product depends on (see Section 4). Also
surfaced and fixed a repo-wide bug in the process: stale compiled
`.js`/`.d.ts` files had been committed directly into `apps/api/src/`
alongside their `.ts` sources (not in the gitignored `dist/`), and Node's
module resolution was silently loading the ancient compiled `app.js` —
meaning **no route registered after the initial scaffold, including
already-existing ones, was actually running**. Removed the stray files and
added `*.tsbuildinfo` to `.gitignore` so it can't recur quietly.

### Phase 2 — Finish the core CRUD (next up)
- `PATCH /events/:id`, `DELETE /events/:id` with owner-only authorization
- `GET /events/:id/rsvps` — attendee list
- `optionalAuth` middleware so event list/detail can tell whether the
  requester has already RSVP'd (`EventDetail.tsx` currently hardcodes
  `isAttending={false}`)
- MIME-type validation on poster uploads (jpeg/png/webp only)
- Edit/delete UI on the organizer's own events (profile → "My Events")

### Phase 3 — The actual distribution feature
- `GET /trending` — top 10 cross-campus by Plug Score, Redis-cached 5 min
- Real per-campus event counts on Explore (replace the `Math.random()` stub),
  make campus cards navigate into that campus's feed
- "Happening Now" banner + trending strip on the main feed
- Filter bar (category / date / entry type) on the feed, per original spec

### Phase 4 — Professional polish
- Root + `apps/api` + `apps/web` READMEs
- Zod-validated env vars at API boot; remove the hardcoded JWT secret
  fallback
- Populate `packages/types` and use it from both apps instead of duplicated
  enum arrays
- Standardized error-response shape across the API (`utils/errors.ts`)

---

## 4. Features to make this a daily habit, not an event-week app

The gap we're solving isn't just "post an event somewhere" — WhatsApp already
does that. It's *reach* and *trust*. The features below are picked because
each one gives a comrade a reason to check the app on a day with no event
they already know about, or gives an organizer a reason to prefer this over a
group broadcast.

Rated by impact on daily engagement vs. effort to build, given the current
stack.

| Feature | Why it matters | Effort |
|---|---|---|
| **Push notifications (PWA)** ✅ | The single biggest lever. WhatsApp forwards work *because* they ping your phone. Without push, comrades have to remember to open the app — nothing else on this list matters much until this exists. | Medium |
| **"Leo Kwenu" daily digest** | One push at ~5pm: "3 events happening at UoN tonight." Turns the feed into something worth a glance every day, not just when you already know an event exists. Now unblocked. | Low, push exists now |
| **Club/organizer pages you follow** ✅ | Campus societies, hostels, and org committees get a page; comrades follow it once instead of joining a new WhatsApp group per semester. Notified only when *that org* posts. This is the direct WhatsApp-group replacement. v1 is thin on purpose (single admin, no membership roles) — see open questions. | Medium |
| **Event comments / logistics thread** | Light per-event chat for "where exactly," "is there parking," "who's got a ride" — the actual reason WhatsApp groups stay alive after the poster is seen. Keeps that conversation in-app instead of spawning a new group chat. | Medium |
| **QR check-in for organizers** | Organizer scans RSVP QR codes at the door. Turns "RSVP" into "verified attendance," which (a) makes Plug Score trustworthy instead of gameable, and (b) gives organizers a real reason to require the app over a WhatsApp headcount. | Medium |
| **Campus vs. campus leaderboard** | Weekly "which campo threw the hardest" ranking by aggregate Plug Score / attendance. Kenyan inter-campus rivalry (UoN vs KU vs JKUAT) is real and free marketing — comrades will screenshot and share this unprompted. | Low |
| **Squad Up (already spec'd)** | Solo attendees get matched with other solo attendees going to the same event. Solves "going alone is awkward," which is a named MVP pain point that's still unbuilt. | Medium |
| **Vibe Check: predict + rate** | Before the event: quick "how lit will this be" poll feeds Plug Score. After: one-tap rating + optional photo. Creates a content loop that makes past events worth browsing, not just upcoming ones. | Medium |
| **Save / personal calendar (.ics, Google Calendar)** | Practical, unglamorous, and exactly the kind of utility that gets an app opened out of habit rather than hype. | Low |
| **Scam/fake-Mchanga reporting** | Money is involved (M-Pesa paybills, Mchanga contributions) — a report/flag mechanism on events protects trust before the platform scales, and it's the difference between "the app my campus trusts" and "the app my campus got burned on." | Low |
| **Referral rewards** | Invite-3-comrades unlocks something (early RSVP window on hyped events, a badge, a Plug Score boost). Straightforward viral loop once accounts exist. | Low |
| **Low-data mode** | Compressed poster thumbnails, a text-only feed toggle. Kenyan mobile data costs are a real adoption barrier — this isn't a nice-to-have, it's a "does a broke comrade actually keep this installed" question. | Low |
| **M-Pesa STK push ticketing** | Already post-MVP in the spec. Turns the app from a bulletin board into the actual payment rail for paid events — big organizer lock-in, but real integration complexity and PCI-adjacent care needed. | High |
| **Verified organizer badges** | Combined with QR check-in and scam reporting, this is what lets a fresher trust an event posted by a stranger instead of only trusting what's forwarded by someone they know. | Low, once check-in exists |

### Suggested next build order for this section
1. ~~Push notifications — unlocks everything else on this list~~ ✅ done
2. ~~Club/organizer follow pages — the direct WhatsApp-group replacement~~ ✅ done
3. Campus leaderboard + daily digest — cheap, high shareability, now unblocked
4. Event comments — keeps logistics chatter in-app
5. QR check-in + verified badges — trust layer
6. Squad Up, Vibe Check — retention/content loop
7. M-Pesa ticketing — once there's enough organizer demand to justify it

---

## 5. Open questions (need a decision, not an engineering guess)

- **Organisation membership model**: v1 gives each club/society page a single
  creator/admin — no co-admins, no member roster. Fine for validating the
  feature, but real student societies usually have multiple committee members
  who'd want posting rights. Worth deciding whether/when to add an
  `OrganisationMember` table before more clubs onboard and start asking for
  it.
- **Push delivery**: PWA web push (no app store, but weaker on iOS Safari) vs.
  a native wrapper later? Given the low-end-Android, data-cost-sensitive
  audience, PWA web push is what's built now — confirm this is right for v1,
  or if iOS comrades are enough of the user base to prioritize differently.
- **Organizer verification**: self-serve (any comrade can create an "org
  page") vs. manually approved? Self-serve is faster to ship but easier to
  abuse.
- **Monetization**: is this meant to stay free-for-students with organizer
  fees on paid-ticket transactions, or is there a different revenue plan?
  Affects how much priority M-Pesa ticketing deserves relative to everything
  else here.
- **Scope for "daily habit" push**: do we build the full feature list in
  Section 4, or pick 2–3 to validate before going further? Recommend
  validating with (1) push notifications + (2) organizer follow pages before
  committing to the rest.
