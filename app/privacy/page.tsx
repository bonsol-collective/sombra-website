import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy — Sombra",
  description:
    "How Sombra handles user data. The Wallet collects no personal data, its optional analytics and crash reporting are off until you allow them, and your private keys never leave your device. This site uses Google Analytics only if you accept.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

const LAST_UPDATED = "December 21, 2026";

// TODO: fill in before this page goes live.
const RELAYER_RETENTION = "[TODO: N days]";
const ACCESS_LOG_RETENTION = "[TODO: N days]";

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
            <h2>Summary</h2>
            <p>
              Sombra is a self-custody, post-quantum privacy protocol for
              Solana. The Wallet collects no personal data, and your private keys
              never leave your device. The Wallet does include optional
              analytics and crash reporting, which stay off until you allow them
              and which you can switch off at any time in Settings (see Section
              5). Below is the full breakdown of what data exists, where it
              lives, and what crosses a network. If you use the default remote
              prover, your proof inputs are sent encrypted to a
              hardware-attested enclave, so the proving server operator cannot
              read them. See Section 4 for detail, and switch to Local prover
              mode if you require zero trust. This website (sombra.tech) is separate: it
              uses Google Analytics only if you accept in the cookie banner, and
              the demo form collects your contact details (see Section 8).
            </p>
          </section>

          <aside className="legal-callout">
            <p>
              {/* TODO: Jayant to confirm this notice, including any audit wording. */}
              <strong>Beta notice.</strong> Sombra is currently in beta and
              operates on Solana Mainnet. Transactions move real tokens with
              real value. This is pre-release software: it may contain bugs, and
              features may change or be removed without notice.
            </p>
          </aside>

          <section>
            <h2>1. Who we are</h2>
            <p>
              The Sombra wallet (the &ldquo;Wallet&rdquo;) is published by
              Bonsol Labs Inc. (&ldquo;Bonsol&rdquo;, &ldquo;we&rdquo;,
              &ldquo;us&rdquo;). This Privacy Policy covers the Sombra browser
              extension, the Sombra prover daemon, the Sombra services the
              Wallet uses, and the marketing site at{" "}
              <a href="https://sombra.tech">sombra.tech</a>.
            </p>
          </section>

          <section>
            <h2>2. Data we do not collect</h2>
            <ul>
              <li>No accounts, no sign-up, no email required to use the Wallet.</li>
              <li>No personal data or account &mdash; the optional analytics described in Section 5 use a random install ID that is not linked to your name, email, or wallet addresses, and crash reports carry no ID.</li>
              <li>No third-party advertising or marketing trackers inside the Wallet (no Google Analytics, Mixpanel, ad networks, or equivalents).</li>
              <li>No tracking cookies inside the Wallet.</li>
              <li>No clipboard scanning, no keystroke logging, no screen capture.</li>
              <li>No sale of data. Ever. There is no data to sell.</li>
            </ul>
          </section>

          <section>
            <h2>3. Data stored locally on your device</h2>
            <p>
              The Wallet uses your browser&rsquo;s local extension storage
              (<code>chrome.storage.local</code>). Nothing in this list is
              transmitted to Bonsol.
            </p>
            <ul>
              <li>
                <strong>Encrypted vault</strong> — your seed phrase and wallet
                keys, encrypted with a key derived from your password via
                PBKDF2 (1,000,000 iterations, SHA-256) and sealed with
                AES-256-GCM. The unencrypted secret only exists in volatile
                memory while the Wallet is unlocked, and is wiped on lock. The
                Wallet locks after 10 minutes without activity, and at most 30
                minutes after you unlock (up to 1 hour while an action is
                running).
              </li>
              <li>
                <strong>Public wallet data</strong> — your Solana public
                address and your private receiving address. These are also
                encrypted at rest.
              </li>
              <li>
                <strong>Cached UTXOs and balances</strong> — to render your
                portfolio instantly when you re-open the popup, the Wallet
                caches your UTXO list (token amounts and history) in <code>chrome.storage.local</code>,{" "}
                <strong>encrypted at rest with AES-256-GCM</strong> under a key
                derived from your wallet secret that only exists in volatile
                memory while the Wallet is unlocked. The sealed snapshot is
                additionally bound (via AEAD associated data) to your account,
                network, and vault, so it cannot be decrypted under a different
                identity, and it cannot be read from the Chrome profile on disk
                while the Wallet is locked. As with any hot wallet, treat a
                device on which the Wallet is currently unlocked as sensitive,
                and avoid shared or untrusted machines.
              </li>
              <li>
                <strong>Pending job state</strong> — the status of in-flight
                deposits, transfers, and withdrawals so the Wallet can
                reconnect to a job after you close the popup.
              </li>
              <li>
                <strong>Token data cache</strong> — the names, symbols, and
                icons of the tokens you hold, encrypted at rest.
              </li>
              <li>
                <strong>Settings</strong> — your prover mode, your analytics
                and crash-reporting preferences, and other UI preferences.
              </li>
            </ul>
          </section>

          <section>
            <h2>4. Network requests the Wallet makes</h2>
            <p>
              The network endpoints the Wallet talks to are limited to the
              following. Most of them are Sombra services that Bonsol
              operates:
            </p>
            <ul>
              <li>
                <strong>Solana RPC</strong> — the Sombra Solana JSON-RPC
                proxy (rpc.sombra.tech), operated by Bonsol. Used to read
                on-chain state (your balances, token accounts, and private-pool
                state) and to submit transactions you authorize. Bonsol and its
                upstream RPC provider can see standard request metadata such as
                your IP address.
              </li>
              <li>
                <strong>Relayer and indexer</strong> — Bonsol-operated
                services. The relayer submits your private actions to Solana,
                so your public account does not appear on chain. It receives
                the public fields of an action (token, fees, and for
                withdrawals the destination Solana wallet and amount), which
                are also visible on the public Solana ledger by design. The
                indexer serves the pool data the Wallet scans, and stores the
                proofs and encrypted payloads your actions upload. Neither
                receives your private keys, your seed phrase, or the cleartext
                token amounts of private transfers; those remain encrypted,
                decryptable only by the receiver.
              </li>
              <li>
                <strong>Market service</strong> — Bonsol-operated
                (market.sombra.tech). It receives the list of tokens you hold
                (not amounts or addresses) and, when you open a token&rsquo;s
                page, that token and the chart range you pick, and returns
                prices, token details, icons, and price charts. It fetches this
                data from Jupiter and Birdeye itself, so they do not see you.
                {/* TODO: remove the next sentence if the Wallet's GitHub image fallback is removed. */}
                If the market service has no icon for a token, the Wallet may
                fetch it from GitHub (raw.githubusercontent.com), which then
                sees your IP address.
              </li>
              <li>
                <strong>Remote prover</strong> (default) — by default, the
                proof inputs needed to generate your ZK proof are sent to a
                Bonsol-operated proving server that runs inside a
                hardware-attested enclave (AMD SEV-SNP). The Wallet first
                checks the enclave&rsquo;s attestation, then encrypts the
                inputs end to end to that enclave. These inputs include the
                decrypted contents of the UTXOs you are spending, the
                recipients and amounts of the action, and the keys needed to
                prove that you own those UTXOs. Your password, your seed
                phrase, and your encrypted vault are never sent. Only the
                enclave can read the inputs; Bonsol operators cannot read them
                in transit or at rest, and you trust the enclave&rsquo;s
                hardware to keep them private. Users who
                require zero trust in the proving operator can switch prover
                mode to &ldquo;Local&rdquo; in Settings (this requires
                separately installing the Sombra prover daemon and disables
                remote proving entirely).
              </li>
              <li>
                <strong>Local prover daemon</strong> (advanced, opt-in) — if
                you separately download and install the Sombra prover daemon
                and switch prover mode in Settings, proofs are generated on
                your own machine. The Wallet talks to the daemon only via
                Chrome native messaging; nothing leaves your device for proof
                generation in this mode.
              </li>
              <li>
                <strong>Analytics (PostHog)</strong> and{" "}
                <strong>crash reporting (Sentry)</strong> — contacted only
                after you allow them (both are off by default and can be turned
                off in Settings). Crash reports reach Sentry through a Bonsol
                server, not directly from your browser. These endpoints
                receive the usage and crash data described in Section 5, and
                never receive your keys, seed phrase, or the cleartext amounts,
                token types, or addresses of your transactions.
              </li>
              <li>
                <strong>Bug reports</strong> — only when you send one from the
                Wallet: the text you write and basic diagnostics go to a Google
                Sheet that Bonsol Labs controls.
              </li>
            </ul>
          </section>

          <section>
            <h2>5. Optional analytics &amp; crash reporting</h2>
            <p>
              To help us fix bugs and understand which features are used, the
              Wallet includes two optional telemetry streams: product analytics
              (PostHog) and crash reporting (Sentry). Both are{" "}
              <strong>off by default</strong>.{" "}
              {/* TODO: true once wallet PR #64 (Allow turns on both) ships. */}
              During setup the Wallet asks you once: &ldquo;Allow&rdquo; turns
              on both, and &ldquo;No thanks&rdquo; leaves both off. Each has its
              own switch in Settings, and turning a switch off stops that stream
              immediately.
            </p>
            <ul>
              <li>
                <strong>Pseudonymous, no personal identity.</strong> Usage
                analytics carry a random install ID created on your device,
                which stays the same until you reset the Wallet. Crash reports
                carry no ID. We do not tie these IDs to your name, email, or
                wallet addresses, and we do not attempt to re-identify you
                across sessions. Our PostHog project discards IP addresses, and
                Sentry receives no IP address.
              </li>
              <li>
                <strong>Analytics (PostHog).</strong> When enabled, the Wallet
                sends product-usage events &mdash; for example which
                screens are opened and whether common actions succeed or fail
                &mdash; so we can prioritize improvements.
              </li>
              <li>
                <strong>Crash reporting (Sentry).</strong> When enabled, the
                Wallet sends error and crash diagnostics (such as
                the error type, a stack trace, and basic environment
                information like the extension version and browser) when
                something goes wrong.
              </li>
              <li>
                <strong>What is never sent.</strong> Neither stream ever
                receives your seed phrase, password, private keys, your
                encrypted vault, or the decrypted amounts, token
                types, or addresses of your transactions. Diagnostic payloads
                are scrubbed to avoid including this data.
              </li>
            </ul>
            <p>
              PostHog and Sentry act as data processors on our behalf and are
              contacted only while the matching switch is on. See Section 9
              for retention.
            </p>
          </section>

          <section>
            <h2>6. Cryptographic design</h2>
            <p>
              Sombra is built on post-quantum primitives. Asymmetric encryption
              uses ML-KEM-1024 (NIST FIPS 203). Hashing uses SHA-256.
              Zero-knowledge proofs use RISC0 STARKs. No part of the protocol
              relies on elliptic curve cryptography for confidentiality. Solana
              account signing still uses Ed25519, which is a property of the
              Solana network, not the Sombra protocol.
            </p>
            <p>
              Two distinct symmetric ciphers are used at different layers:
            </p>
            <ul>
              <li>
                <strong>On-chain UTXO payloads</strong> are encrypted with{" "}
                <strong>AES-256-GCM</strong>. For each UTXO, the sender uses
                ML-KEM-1024 to encapsulate a fresh shared secret against the
                receiver&rsquo;s public key; a key derived from that shared
                secret encrypts the payload. Only the receiver &mdash; who holds
                the matching secret key &mdash; can decapsulate the same secret
                and decrypt the payload.
              </li>
              <li>
                <strong>The local encrypted vault</strong> (the file containing
                your seed phrase and wallet keys in browser storage) is
                sealed with <strong>AES-256-GCM</strong>, using a key derived
                from your password via PBKDF2 (1,000,000 iterations, SHA-256).
                See Section 3 for the full at-rest description.
              </li>
            </ul>

            <p>
              <strong>What Sombra hides, and what it does not.</strong>
              Token amounts and token types of private transfers are
              encrypted on-chain and only the receiver can decrypt them, and
              the sender and receiver of a private transfer do not appear on
              the public Solana ledger. What Sombra does <em>not</em> hide is
              the existence and timing of transactions, deposits into the
              private pool (the public account, token, and amount), and the
              destination wallet, token, and amount of any withdrawal back to
              a regular Solana wallet (these have to be public so the SPL
              token program can execute the transfer). Registering your
              private address, and submitting an action yourself instead of
              through the relayer, also show your public account. 
              Anyone evaluating Sombra for a specific threat model
              should review this trade-off carefully.
            </p>
            <p>
              <strong>Anonymity is not guaranteed.</strong> Even with on-chain
              payload encryption, your activity may be deanonymized through
              transaction timing and graph analysis, correlation with the
              destination wallets you withdraw to, the network metadata (such as
              IP addresses) that the services in Section 4 can see, or your own
              off-chain disclosures.
              Sombra reduces what is visible on-chain; it does not make you
              anonymous.
            </p>
          </section>

          <section>
            <h2>7. Permissions the extension requests</h2>
            <ul>
              <li>
                <code>storage</code> and <code>unlimitedStorage</code> — to
                persist your encrypted vault, cached state, and settings on
                your device.
              </li>
              <li>
                <code>nativeMessaging</code> — to communicate with the local
                Sombra prover daemon.
              </li>
              <li>
                <code>alarms</code> — to schedule background checks on
                in-flight proof submissions so a stuck or slow proof can be
                detected and recovered even when the popup is closed.
              </li>
              <li>
                <code>notifications</code> — to tell you when an action
                finishes or needs your attention.
              </li>
              <li>
                <code>sidePanel</code> — to open the Wallet in Chrome&rsquo;s
                side panel.
              </li>
              <li>
                <code>host_permissions</code> — limited to the Sombra RPC,
                indexer, relayer, and remote prover, the prover&rsquo;s
                attestation list, and AMD&rsquo;s attestation certificate
                service (kdsintf.amd.com) (the Wallet uses the remote prover by
                default; the local daemon path uses native messaging instead,
                which doesn&rsquo;t require an HTTPS host permission).
                No content scripts; the extension never reads or modifies any
                website you visit.
              </li>
            </ul>
          </section>

          <section>
            <h2>8. Marketing site (sombra.tech)</h2>
            <p>
              The marketing site uses Vercel hosting and Vercel Analytics for
              aggregate traffic measurement (page views, referrers,
              user-agent). Vercel Analytics is cookieless and does not build a
              cross-site profile of you.
            </p>
            <p>
              <strong>Google Analytics, only if you accept.</strong> On your
              first visit a banner asks you. Until you press Accept, the site
              loads nothing from Google for analytics; if you press Reject, it
              never does. If you accept, Google Analytics sets the{" "}
              <code>_ga</code> cookies (they last up to 2 years) and Google
              receives your IP address, browser details and the pages you visit,
              to measure how people use the site. Google processes this data on
              our behalf. We do not use it for advertising: ad storage, ad
              personalization and Google signals are off. Your choice is stored
              in your browser for 6 months. You can change it at any time with
              &ldquo;Cookie settings&rdquo; at the bottom of each page; a
              Reject deletes the Google Analytics cookies. A browser or
              extension that blocks trackers also stops it.
            </p>
            <p>
              <strong>Demo requests.</strong> The &ldquo;Book a demo&rdquo; form
              sends your first and last name, job title, work email, company and
              message to a Google Sheet that Bonsol Labs controls, so that we
              can answer you. When the form shows a reCAPTCHA check, Google
              reCAPTCHA receives data about your browser and sets its own
              cookie, to stop spam. You can ask us to delete your request at any
              time.
            </p>
          </section>

          <section>
            <h2>9. Data retention</h2>
            <ul>
              <li>
                <strong>Local device data</strong> — your encrypted vault,
                cached UTXOs, job state, and settings remain on your device
                until you delete the extension&rsquo;s data or uninstall it. We
                never receive them and therefore never retain them.
              </li>
              <li>
                <strong>Remote prover inputs</strong> — proof inputs sent to the
                Bonsol proving server are held only transiently in the
                enclave&rsquo;s memory for the duration of proof generation (a
                finished result is kept in memory for up to 10 minutes) and are
                not written to persistent storage.
              </li>
              <li>
                {/* TODO: confirm the relayer retention limit and that the indexer guards are deployed. */}
                <strong>Relayer and indexer</strong> — the relayer keeps the
                public fields of an action for {RELAYER_RETENTION}. The indexer
                keeps pool data, proofs, and encrypted payloads for as long as
                the service runs, because Wallets need them to sync; we do not
                offer them to the public. The resulting transactions are, by
                design, public on the Solana ledger.
              </li>
              <li>
                <strong>Solana RPC metadata</strong> — standard request metadata
                (including your IP address) may be logged by Bonsol&rsquo;s
                services for up to {ACCESS_LOG_RETENTION}, and by the upstream
                RPC provider under their own retention policy, which we do not
                control.
              </li>
              <li>
                <strong>Analytics &amp; crash-reporting data</strong> — when the
                matching switch is on, usage events (PostHog, with a random
                install ID and no IP address) and crash diagnostics (Sentry,
                with no ID and no IP address) are retained by those processors
                under their standard retention policies. Turning a switch off
                in Settings stops further collection from that stream.
              </li>
              <li>
                <strong>Demo requests</strong> — kept in our Google Sheet only to
                answer your request and follow up on it, and deleted on request.
              </li>
              <li>
                <strong>Website analytics</strong> — if you accepted Google
                Analytics, Google keeps the event data for the retention period
                set in our Google Analytics account (2 months), then deletes it.
              </li>
            </ul>
          </section>

          <section>
            <h2>10. Children</h2>
            <p>
              Sombra is not intended for users under 13 (or under 16 in the
              EU). We do not knowingly collect data from minors.
            </p>
          </section>

          <section>
            <h2>11. Changes to this policy</h2>
            <p>
              When this policy changes in a material way, we will update the
              date above and announce the change in the Wallet&rsquo;s release
              notes. Continued use of the Wallet after a change constitutes
              acceptance of the updated policy.
            </p>
          </section>

          <section>
            <h2>12. Contact</h2>
            <p>
              Questions, deletion requests, or security disclosures:{" "}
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
