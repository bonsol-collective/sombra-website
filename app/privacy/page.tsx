import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | Sombra",
  description:
    "How the Sombra wallet and sombra.tech handle data: what stays on your device, what each Sombra service sees and keeps, error reports and usage analytics that stay off until you allow them, and remote proving in a TEE.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

const LAST_UPDATED = "December 21, 2026";

// Values that the code does not fix yet. Replace each one before this page is published.
// TODO: the relayer retention limit is being added. Put its value here when it ships.
const RELAYER_RETENTION = "[TODO: N days]";
// TODO: read the event retention in the PostHog project settings.
const POSTHOG_RETENTION = "[TODO: PostHog retention period]";
// TODO: read the event retention of the Sentry project (plan and settings).
const SENTRY_RETENTION = "[TODO: Sentry retention period]";
// TODO: confirm with infra how long the edge proxy keeps access logs (and that it does not log POST /v1/telemetry).
const ACCESS_LOG_RETENTION = "[TODO: access log retention]";
// TODO: decide how long rows in the Report a bug sheet stay before we delete them.
const BUG_REPORT_RETENTION = "[TODO: bug report retention]";
// TODO: confirm the event data retention set in the Google Analytics property (the old page said 2 months).
const GA_RETENTION = "[TODO: 2 months, confirm in Google Analytics]";

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main className="page">
        <div className="legal">
        <header className="legal-header">
          <div className="legal-eyebrow">Legal</div>
          <h1 className="legal-title">Privacy Policy</h1>
          <div className="legal-meta">Last updated: {LAST_UPDATED}</div>
        </header>

        <article className="legal-body">
          <section>
            <h2>1. Summary</h2>
            <p>
              Sombra is a self-custody privacy wallet for Solana. You hold your
              keys. We never receive your recovery phrase, your password or your
              wallet keys, and there are no accounts and no sign-up.
            </p>
            <p>
              The Wallet does talk to services that we operate: an RPC service,
              an indexer, a relayer, a market service and a remote prover. Each
              of them sees your IP address and the time of each request. Section
              5 lists what each one receives and what it can link. When you use
              the remote prover (the default), your transaction inputs,
              including the keys that can spend your notes, go to a server that
              protects them only with a TEE. Section 7 explains this.
            </p>
            <p>
              Error reports and usage analytics are off until you allow them
              (Section 6). This website (sombra.tech) uses Google Analytics only
              if you accept it in the cookie banner (Section 11).
            </p>
          </section>

          {/* TODO: Jayant to confirm the audit wording */}
          <aside className="legal-callout">
            <p>
              <strong>Mainnet beta notice.</strong> Sombra runs on Solana
              mainnet and is in beta. It is pre-release software. It can contain
              bugs, and features can change or be removed without notice. You
              use real funds, and those funds are at risk. The protocol has not
              completed an external security audit.
            </p>
          </aside>

          <section>
            <h2>2. Who we are</h2>
            <p>
              The Sombra wallet (the &ldquo;Wallet&rdquo;) is published by
              Bonsol Labs Inc. (&ldquo;Bonsol&rdquo;, &ldquo;we&rdquo;,
              &ldquo;us&rdquo;). This Privacy Policy covers the Sombra browser
              extension, the Sombra services that the Wallet contacts, the
              Sombra local prover, and the website at{" "}
              <a href="https://sombra.tech">sombra.tech</a>.
            </p>
          </section>

          <section>
            <h2>3. What we do not collect</h2>
            <ul>
              <li>No accounts, no sign-up and no email to use the Wallet.</li>
              <li>
                Never your recovery phrase, your password or your private keys.
              </li>
              <li>
                No advertising or marketing trackers inside the Wallet, and no
                tracking cookies.
              </li>
              <li>
                No clipboard scanning, no keystroke logging and no screen
                capture. The Wallet has no content scripts, so it does not read
                or change the websites you visit.
              </li>
              <li>No sale of data.</li>
            </ul>
          </section>

          <section>
            <h2>4. Data on your device</h2>
            <p>
              The Wallet keeps its data in your browser&rsquo;s extension
              storage. Nothing in this section is sent to us.
            </p>
            <ul>
              <li>
                <strong>Your wallet secrets.</strong> Your 24-word recovery
                phrase, your keys, your notes, your history, your pending
                actions and your contacts are encrypted with AES-256-GCM before
                they are stored. The key comes from your password through
                PBKDF2-HMAC-SHA256 with 1,000,000 iterations and a random salt.
                Your password is not stored.
              </li>
              <li>
                <strong>While unlocked.</strong> The key that opens your data is
                kept in memory only. The Wallet locks after 10 minutes without
                use, and at the latest 30 minutes after you unlock. While an
                action runs, it can stay unlocked for up to 1 hour. Lock removes
                the keys from memory.
              </li>
              <li>
                <strong>What is not encrypted.</strong> Some small values stay
                readable: storage names and sizes, the settings of the encrypted
                vault (algorithm, salt and iteration count), a few display
                preferences, your choice for error reports and usage analytics,
                the random install ID of usage analytics, and usage events that
                are not sent yet. None of these holds an address, an amount or a
                key.
              </li>
            </ul>
            <p>
              A person who can use your browser while the Wallet is unlocked can
              see your data. Do not use the Wallet on shared or untrusted
              devices.
            </p>
          </section>

          <section>
            <h2>5. Services the Wallet contacts</h2>
            <p>
              Every service below sees your IP address, the time of each request
              and its size. TLS protects the traffic on the way, but it does not
              hide these facts from the service. Requests to our RPC, indexer,
              relayer and prover carry a header with the Wallet version. The
              front servers of our services keep standard access logs (IP
              address, time and requested path) for {ACCESS_LOG_RETENTION}.
            </p>
            <ul>
              <li>
                <strong>Sombra RPC (operated by us).</strong> Receives the reads
                of your public Solana account and its token accounts, token
                details, the checks that show if your notes are spent, status
                checks, and the transactions you sign. Because one service gets
                both your public account reads and the checks for your private
                notes, it can link your public account to your private sends and
                receives, also when the relayer submits them.
              </li>
              <li>
                <strong>Sombra indexer (operated by us).</strong> Receives
                requests for ranges of the note list (each range starts at a
                multiple of 256, not at your exact position), lookups of a
                recipient&rsquo;s public keys, and uploads of encrypted note data
                and proof bundles. When you look up a recipient, it can link your
                IP address to that recipient. During a restore, it learns the
                day on which your Sombra address was registered.
              </li>
              <li>
                <strong>Sombra relayer (operated by us).</strong> Receives the
                public fields of each private action that you let it submit, and
                status checks. It submits the transaction, so your public account
                does not show as the sender on chain. It can link an action to
                the IP address that sent it. It does not store your IP address:
                for its request limits it keeps only a salted hash, in memory.
              </li>
              <li>
                <strong>Sombra remote prover (operated by us, in a TEE).</strong>{" "}
                Receives your encrypted proof request and the checks for its
                result. See Section 7.
              </li>
              <li>
                <strong>AMD (kdsintf.amd.com).</strong> Receives requests for
                the certificates that check the prover&rsquo;s attestation. No
                wallet data is sent.
              </li>
              <li>
                <strong>GitHub Pages.</strong> Hosts our signed list of approved
                prover builds. GitHub sees the request, but no wallet data.
              </li>
              <li>
                <strong>Sombra market service (market.sombra.tech).</strong>{" "}
                While the Wallet is unlocked, about once a minute, it receives
                the mint addresses of the tokens you hold, private ones
                included, and returns USD prices, token details and token
                icons. When you open a token&apos;s page, it also receives that
                token&apos;s mint and the chart range you pick, and returns the
                token&apos;s details and price chart. It gets no address and no
                amount, but it can learn which tokens an IP address holds. It
                gets prices, token details and charts from Jupiter and Birdeye
                and fetches icons itself, so Jupiter, Birdeye and the image
                hosts do not see you.
              </li>
              {/* TODO: remove this paragraph if the GitHub fallback is removed */}
              <li>
                <strong>
                  GitHub (raw.githubusercontent.com and
                  gist.githubusercontent.com).
                </strong>{" "}
                If our market service cannot supply a token&rsquo;s icon and the
                token&rsquo;s details point to GitHub, your browser gets the
                details or the image from GitHub directly. GitHub sees your IP
                address, the time and the address of the file, which names the
                token. No wallet data is sent.
              </li>
              <li>
                <strong>PostHog (us.i.posthog.com).</strong> Only if you allow
                usage analytics. See Section 6.
              </li>
              <li>
                <strong>Sentry, through our server.</strong> Only if you allow
                error reports. See Section 6.
              </li>
              <li>
                <strong>Report a bug (Google).</strong> Only when you press
                Submit report in Settings &gt; Help &amp; support &gt; Report a
                bug. The report goes to a Google Apps Script, which writes it to
                a Google Sheet that we control. It holds a random report ID, the
                text you write, the network and the Wallet version. With
                &ldquo;Include diagnostics&rdquo; on (the default), it also holds
                your browser version, error codes, action steps and prover
                state. It never holds an address, an amount, a key or your
                phrase. Google sees your IP address and the time.
              </li>
              <li>
                <strong>Links you open.</strong> If you open a transaction in
                the Solana Explorer, or open a faucet, that website sees what is
                in the link and your visit.
              </li>
            </ul>
          </section>

          <section>
            <h2>6. Error reports and usage analytics</h2>
            {/* TODO: true once wallet PR #64 (Allow turns on both) ships */}
            <p>
              Both are off until you allow them. During setup, one step asks
              you. If you skip that step, a card on Home asks once.
              &ldquo;Allow&rdquo; turns on both. &ldquo;No thanks&rdquo; leaves
              both off. You can turn each one on or off at any time in Settings
              &gt; Privacy.
            </p>
            <ul>
              <li>
                <strong>Error reports (Sentry).</strong> When the Wallet hits an
                error, an action stays stuck, or a service does not answer, it
                sends one report at once, also while locked. A report holds the
                action type, the step, the error code and type, the service and
                its state, the level, the time, the Wallet version, the network,
                the prover mode, the Chrome major version, and the file, line
                and column in the Wallet&rsquo;s code. It holds no user ID and
                no install ID. Reports go through our server
                (market.sombra.tech) to Sentry. Our server sees your IP address
                and keeps only a salted hash of it in memory, for at most one
                hour. Reports reach Sentry with no IP address, and our Sentry
                project does not store IP addresses.
              </li>
              <li>
                <strong>Usage analytics (PostHog).</strong> The screens you
                open, setup steps, the kind and the result of each money action,
                step times rounded to 0.5 seconds, error codes, the prover mode,
                the Wallet version and the network. Your browser sends these
                directly to PostHog, which sees your IP address. We tell PostHog
                not to compute a location, and our PostHog project discards IP
                addresses. Session recording is off. Events outside a money
                action carry a random install ID. This ID is pseudonymous: it
                does not name you, but it stays the same on this device until
                you reset the Wallet. Each money action uses its own random ID
                instead. PostHog records the time of each event. While Sombra
                has few users, these times could be matched to public
                transactions.
              </li>
            </ul>
            <p>
              Neither ever carries your phrase, password, keys, addresses,
              balances, amounts, tokens, transaction IDs or contacts. Turning
              usage analytics off sends one event that records the change, and
              deletes the events not sent yet. Turning error reports off stops
              reports and cancels one in progress. PostHog and Sentry process
              this data for us.
            </p>
          </section>

          <section>
            <h2>7. Remote proving in a TEE</h2>
            <p>
              Each private action needs a proof that it follows the rules. By
              default, the Wallet asks our remote prover to make this proof. The
              prover runs in a TEE (a sealed, attested server enclave; here an
              AMD SEV-SNP confidential virtual machine). Before it sends
              anything, the Wallet checks the prover&rsquo;s attestation
              against our signed list of approved prover builds. Then it
              encrypts the request to that enclave with X-Wing (ML-KEM-768 with
              X25519).
            </p>
            <p>
              The request holds your transaction inputs: the notes you spend,
              amounts, tokens, recipients, and the spend and nullifier keys that
              can spend your notes. Only the TEE protects these inputs from us
              and from the people who run the server. If that protection fails,
              a person with access to the server could read them and could
              spend your notes. The prover keeps your inputs in memory inside
              the TEE only while it makes the proof, and does not write them to
              disk. It keeps the finished proof in memory for 10 minutes, so the
              Wallet can collect it. The server outside the enclave still sees
              your IP address, the time and the size of each request.
            </p>
            <p>
              <strong>Local prover.</strong> If you install the Sombra local
              prover and choose Local in Settings, proofs are made on your own
              computer. The Wallet talks to it through Chrome native messaging
              and opens no network connection for this. Your inputs stay on your
              device.
            </p>
          </section>

          <section>
            <h2>8. What is public</h2>
            <p>Solana is a public ledger. Anyone can read these facts:</p>
            <ul>
              <li>
                That a Sombra action happened, when it happened, and its public
                fields.
              </li>
              <li>
                Your public Solana account pays to register your Sombra address,
                so the two are linked on chain.
              </li>
              <li>
                When you make tokens private (a deposit) or make tokens public
                (a withdrawal), the public account, the token and the amount are
                visible.
              </li>
              <li>
                If you submit a private action yourself instead of through the
                relayer, your public account signs it and is linked to it.
              </li>
            </ul>
            <p>
              The amount, the token and the recipient of a private send are in
              encrypted notes. Only the recipient can read them.
            </p>
            {/* TODO: confirm the indexer guards are deployed before publishing */}
            <p>
              Our indexer also stores the encrypted note data and the proof
              bundles that wallets upload. We do not offer these to the public.
            </p>
            <p>
              <strong>Privacy is not guaranteed.</strong> Your activity can
              still be traced through timing, links to the public accounts you
              deposit from or withdraw to, the services in Section 5, or what
              you tell others. Sombra reduces what is visible on chain. It does
              not make you anonymous.
            </p>
          </section>

          <section>
            <h2>9. Cryptography</h2>
            <ul>
              <li>
                <strong>Notes.</strong> Each note is encrypted to the
                recipient&rsquo;s weekly ML-KEM-1024 key (a NIST post-quantum
                key exchange). The shared secret goes through HKDF to make an
                AES-256-GCM key.
              </li>
              <li>
                <strong>Data on your device.</strong> AES-256-GCM, with a key
                from your password through PBKDF2-HMAC-SHA256 (1,000,000
                iterations).
              </li>
              <li>
                <strong>Prover channel.</strong> X-Wing (ML-KEM-768 with X25519)
                to the attested TEE. The attestation itself uses classical
                signatures from AMD.
              </li>
              <li>
                <strong>Proofs.</strong> RISC Zero STARK proofs show that an
                action follows the rules.
              </li>
              <li>
                <strong>Solana.</strong> Solana transactions use Ed25519
                signatures. This is a property of the Solana network.
              </li>
            </ul>
            <p>
              This is not a claim that the Wallet, Solana or the whole system is
              secure against quantum computers.
            </p>
          </section>

          <section>
            <h2>10. Extension permissions</h2>
            <ul>
              <li>
                <code>storage</code> and <code>unlimitedStorage</code>: to keep
                your encrypted wallet data and settings on your device.
              </li>
              <li>
                <code>alarms</code>: to check on actions in progress when the
                Wallet window is closed.
              </li>
              <li>
                <code>notifications</code>: to tell you that an action finished,
                failed or was cancelled. The message shows no amount, address or
                token.
              </li>
              <li>
                <code>nativeMessaging</code>: to talk to the Sombra local
                prover, only in Local prover mode.
              </li>
              <li>
                <code>sidePanel</code>: to open the Wallet in the browser side
                panel.
              </li>
              <li>
                Host permissions: only our RPC, indexer, relayer and prover, the
                AMD certificate service, and the host of our approved prover
                list. The market service, PostHog, the error report route,
                Report a bug and GitHub are reached with ordinary web requests,
                without a host permission.
              </li>
            </ul>
          </section>

          <section>
            <h2>11. Website (sombra.tech)</h2>
            <p>
              The website is hosted on Vercel and uses Vercel Analytics to count
              page views, referrers and browser types. Vercel Analytics uses no
              cookies and does not build a profile of you across sites.
            </p>
            <p>
              <strong>Google Analytics, only if you accept.</strong> On your
              first visit a banner asks you. Until you press Accept, the site
              loads nothing from Google for analytics. If you press Reject, it
              never does. If you accept, Google Analytics (through Google Tag
              Manager, container GTM-KBGCBD3Q) sets the <code>_ga</code> cookies
              (they last up to 2 years), and Google receives your IP address,
              browser details and the pages you visit. Google processes this
              data for us. We do not use it for advertising: ad storage, ad
              personalization and Google signals are off. Your choice is stored
              in your browser for 182 days (about 6 months). You can change it
              at any time with &ldquo;Cookie settings&rdquo; at the bottom of
              each page. Reject deletes the Google Analytics cookies. A browser
              or extension that blocks trackers also stops it.
            </p>
            <p>
              <strong>Demo requests.</strong> The &ldquo;Book a demo&rdquo; form
              sends your first and last name, job title, work email, company and
              message through our server to a Google Sheet that we control, so
              that we can answer you. When the form shows a reCAPTCHA check,
              Google reCAPTCHA receives data about your browser and sets its own
              cookie, to stop spam.
            </p>
          </section>

          <section>
            <h2>12. Retention</h2>
            <ul>
              <li>
                <strong>Your device.</strong> Wallet data stays until you reset
                the Wallet or remove the extension. A reset deletes the install
                ID and the unsent usage events. Your choice for error reports
                and usage analytics stays after a reset.
              </li>
              <li>
                <strong>Remote prover.</strong> Your inputs stay in memory in
                the TEE only while the proof is made. The finished proof stays in
                memory for 10 minutes.
              </li>
              <li>
                <strong>Market service.</strong> For request limits, your IP
                address stays in memory for about 60 seconds. For error reports,
                a salted hash of it stays in memory for at most one hour.
              </li>
              {/* TODO: the relayer retention limit does not exist yet. Set RELAYER_RETENTION when it ships. */}
              <li>
                <strong>Relayer.</strong> We keep relay records for{" "}
                {RELAYER_RETENTION}.
              </li>
              <li>
                <strong>Indexer.</strong> We keep encrypted note data, public
                keys and proof bundles with no time limit, because recipients
                and restores need them.
              </li>
              <li>
                <strong>Access logs.</strong> Our front servers keep them for{" "}
                {ACCESS_LOG_RETENTION}.
              </li>
              <li>
                <strong>Usage analytics.</strong> PostHog keeps events for{" "}
                {POSTHOG_RETENTION}.
              </li>
              <li>
                <strong>Error reports.</strong> Sentry keeps reports for{" "}
                {SENTRY_RETENTION}.
              </li>
              <li>
                <strong>Bug reports.</strong> We keep them in our Google Sheet
                for {BUG_REPORT_RETENTION}.
              </li>
              <li>
                <strong>Demo requests.</strong> We keep them in our Google Sheet
                to answer your request and follow up on it, and delete them when
                you ask.
              </li>
              <li>
                <strong>Website analytics.</strong> If you accepted Google
                Analytics, Google keeps the event data for {GA_RETENTION}, then
                deletes it.
              </li>
              <li>
                <strong>Solana.</strong> Data on the Solana ledger is permanent.
                No one can delete it.
              </li>
            </ul>
          </section>

          <section>
            <h2>13. Your choices</h2>
            <ul>
              <li>
                Turn error reports and usage analytics on or off at any time in
                Settings &gt; Privacy.
              </li>
              <li>
                Use the local prover to keep your transaction inputs on your
                device.
              </li>
              <li>
                Let the relayer submit private actions, so your public account
                does not sign them.
              </li>
              <li>
                Reset the Wallet or remove the extension to delete its data from
                your device.
              </li>
              <li>
                Change your cookie choice on this website with &ldquo;Cookie
                settings&rdquo;.
              </li>
              <li>
                Ask us to delete a demo request, a bug report or other data you
                sent us. Most service data is not linked to your name, so tell
                us how to find it (for example, a report ID).
              </li>
            </ul>
          </section>

          <section>
            <h2>14. Children, changes and contact</h2>
            <p>
              Sombra is not for users under 13 (or under 16 in the EU). We do
              not knowingly collect data from children.
            </p>
            <p>
              When this policy changes in an important way, we change the date
              above and announce the change in the Wallet&rsquo;s release notes.
              If you continue to use the Wallet after a change, you accept the
              new policy.
            </p>
            <p>
              Questions, deletion requests or security reports:{" "}
              <a href="mailto:sombra@bonsol.org">sombra@bonsol.org</a>.
            </p>
          </section>
        </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
