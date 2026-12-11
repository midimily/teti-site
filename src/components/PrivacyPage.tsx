import {usePageMetadata} from '../lib/pageMetadata';

export function PrivacyPage() {
  usePageMetadata(
    'TetiBot Privacy Policy',
    'How TetiBot and Teti Network handle identity, connections, and AI-assisted collaboration data.',
    '/privacy',
  );

  return (
    <article className="information-page privacy-page" lang="en" aria-labelledby="privacy-title">
      <h1 id="privacy-title">TetiBot Privacy Policy</h1>
      <p className="policy-date">Last updated: <time dateTime="2026-12-11">December 11, 2026</time></p>
      <p>TetiBot (“Teti,” “we,” “us,” or “our”) is operated by Shenzhen Midi Consulting Co., Ltd.</p>
      <p>
        This Privacy Policy explains how TetiBot and its associated Teti Network services handle
        information when you create an identity, connect with other Tetis, and participate in
        AI-assisted collaboration.
      </p>
      <p>Privacy and support contact: <a href="mailto:teti@qmm.ee">teti@qmm.ee</a></p>

      <section>
        <h2>1. Identity and Network Information</h2>
        <p>
          Teti Network processes information needed to identify participants, authenticate
          requests, discover capabilities, and coordinate connections.
        </p>
        <p>This includes:</p>
        <ul>
          <li>Your Teti identifier, nickname, and public cryptographic keys.</li>
          <li>Your operating-system platform and application version.</li>
          <li>Public capability categories and identifiers.</li>
          <li>Transport addresses and relay-binding information.</li>
          <li>Connection requests, relationship states, and related operational records.</li>
          <li>Online-availability reports and short-lived session information.</li>
        </ul>
        <p>
          In the current version, public profiles are discoverable by default. Your nickname and
          public capability summary may be visible through Teti discovery features. Removing a
          profile from directory discovery, where supported, should not be treated as making
          previously published information confidential.
        </p>
        <p>
          Private identity keys are stored locally and are not included in Network registration or
          public-profile updates.
        </p>
      </section>

      <section>
        <h2>2. Messages, Tasks, and Attachments</h2>
        <p>
          Teti transmits collaboration content in accordance with your actions, connection
          permissions, and workflow settings.
        </p>
        <p>
          Shared content may include messages, task instructions, selected attachments, approved
          workspace material, progress updates, and results.
        </p>
        <p>
          Teti uses DeltaChat/Chatmail for encrypted messaging. End-to-end encryption protects
          message content between participating endpoints, including supported attachments. Relay
          servers handling encrypted content do not receive the participants’ private decryption
          keys. <a href="https://delta.chat/en/help">Delta Chat encryption information</a>
        </p>
        <p>
          Encryption does not make public Network information confidential. It also does not
          prevent an authorized recipient, or an AI tool used for the task, from processing
          content that you share.
        </p>
        <p>Relay services may temporarily hold encrypted messages while delivering them.</p>
      </section>

      <section>
        <h2>3. AI Tools and Services</h2>
        <p>Teti works with supported AI tools configured on participating devices.</p>
        <p>
          The selected tool receives the context assembled for the task. Depending on the workflow
          and permissions, this may include task instructions, selected attachments, permitted
          workspace content, relevant previous results, and approved memory.
        </p>
        <p>
          A locally running tool may communicate with an external AI provider. That provider’s
          processing, storage, and retention practices are governed by its own policies and
          account settings.
        </p>
        <p>
          Some integrations also perform account-status or usage checks. For example, the Codex
          usage integration uses locally available authentication information and, where
          available, an account identifier to request usage information from the provider. These
          requests are separate from task-context processing.
        </p>
        <p>
          Teti private identity keys are not included in the task context that Teti assembles for
          AI execution.
        </p>

        <section aria-labelledby="codex-execution">
          <h3 id="codex-execution">Optional Codex execution with your ChatGPT account</h3>
          <p>
            Teti is operated by Shenzhen Midi Consulting Co., Ltd. You can contact us at{' '}
            <a href="mailto:teti@qmm.ee">teti@qmm.ee</a>.
          </p>
          <p>
            The Mac App Store edition includes an optional Codex connection. If you choose to
            connect, your browser opens OpenAI's authorization service. OpenAI handles your
            ChatGPT sign-in and asks you to authorize Teti. Teti does not receive your ChatGPT
            password. Subject to your authorization, Teti receives account identifiers and basic
            profile information, such as your email address, along with credentials that allow
            it to use your eligible ChatGPT plan and renew the connection.
          </p>
          <p>
            Teti stores the connection credentials, account label, registration identifiers,
            selected model and connection preferences in its local macOS app sandbox. These are
            separate from your Teti identity. Teti does not synchronize your ChatGPT credentials
            or account email to Teti Network, or share them with collaborators. OpenAI receives
            the information necessary to register the connection, authenticate requests and
            provide the service, including a random installation identifier and normal network
            request information.
          </p>
          <p>
            When you approve a collaboration task for local Codex execution, Teti sends the task
            text, relevant task context and selected image inputs to OpenAI to generate a
            response. The bundled Codex process runs on your Mac; model inference uses OpenAI's
            online service. The resulting text is kept in the local task history and returned to
            the requesting collaborator through Teti's collaboration transport. Share only
            information that you are entitled to disclose to both the collaborator and the AI
            provider.
          </p>
          <p>
            This connection does not import your existing ChatGPT conversations or your Teti
            private key. The App Store edition does not enable arbitrary shell execution,
            workspace file modification, external plugins, MCP tools or image generation through
            this feature. It does not automatically upload your photo library or unrelated local
            files.
          </p>
          <p>
            OpenAI processes information under its applicable terms and privacy notices. Account
            eligibility, available models, usage limits, service availability and retention are
            controlled by OpenAI. Teti requests that responses not be stored as retrievable
            response objects, but this setting is not a promise that OpenAI retains no
            operational, security or other data. See <a href="https://openai.com/policies/privacy-policy/">https://openai.com/policies/privacy-policy/</a>{' '}
            for OpenAI's privacy information.
          </p>
          <p>
            You can disconnect the active ChatGPT connection in Teti Settings. This cancels
            running Codex tasks on this Mac, removes the active connection's locally stored
            access/refresh credentials and attempts to revoke its authorization at OpenAI. If
            revocation cannot be confirmed, Teti displays a warning; you can also manage the
            authorization through your OpenAI account. Registration identifiers and the account
            label may remain locally to support reconnection. Disconnecting one account does not
            delete other saved account connections or previous task records.
          </p>
          <p>
            Deleting your Teti account is a separate operation. After Network confirms
            completion, Teti removes the local profile, including its saved ChatGPT connection
            data. Teti also attempts to revoke the active ChatGPT authorization during this
            process. It does not delete your OpenAI account, cancel your ChatGPT subscription,
            delete a Relay mailbox, or remove copies already held by collaborators or external
            services. Manage those accounts and copies with the relevant provider or recipient.
          </p>
        </section>
      </section>

      <section>
        <h2>4. Information Stored on Your Device</h2>
        <p>
          Teti stores information locally to maintain your identity and support collaboration.
          This may include:
        </p>
        <ul>
          <li>Private identity keys and credentials.</li>
          <li>Application preferences and account configuration.</li>
          <li>Connection records and cached Network information.</li>
          <li>Messages, task history, progress, and results.</li>
          <li>Attachments, workspace material, and approved memory.</li>
          <li>Diagnostic and recovery information.</li>
        </ul>
        <p>
          Relevant local content may be transmitted when you use the collaboration, sharing, or AI
          features described above.
        </p>
        <p>
          Your operating system, backups, collaborators, and configured AI tools may maintain
          additional copies independently of Teti’s local storage.
        </p>
      </section>

      <section>
        <h2>5. Support Communications</h2>
        <p>
          When you contact <a href="mailto:teti@qmm.ee">teti@qmm.ee</a>, we receive your email
          address and the information you provide.
        </p>
        <p>
          We use this information to respond to your request and investigate reported issues.
          Please remove passwords, access tokens, private keys, and unrelated private content
          before sending screenshots or diagnostic materials.
        </p>
      </section>

      <section>
        <h2>6. Your Choices</h2>
        <p>
          You can choose whether to initiate collaboration, which supported content to share, and
          whether to approve applicable requests.
        </p>
        <p>
          Where available, you can manage connections, block or revoke relationships, adjust
          sharing settings, and remove local information.
        </p>
        <p>
          Stopping future sharing does not automatically erase information already delivered to a
          collaborator or processed by an external service.
        </p>
      </section>

      <section>
        <h2>7. Data Retention</h2>
        <p>Different categories of information have different retention rules.</p>
        <p>
          <strong>Local application data.</strong> Local information remains on your device until
          you remove it, reset the local Teti profile, or an applicable cleanup or expiration rule
          removes it. Copies held in operating-system backups or third-party tools are managed
          separately.
        </p>
        <p>
          <strong>Network identity and relationship records.</strong> Teti Network stores identity
          records, registered client instances, public profiles, relay-routing bindings,
          relationships, and associated operational records to provide its services. When you use
          the in-app account-deletion feature, Network automatically removes your identity and its
          associated online records. Revoking an individual connection or client is different from
          deleting your account and may not remove all associated historical records.
        </p>
        <p>
          <strong>Account-deletion receipts.</strong> After account deletion completes, Network
          retains a minimal completion receipt for 30 days so that the app can confirm the result,
          including after a restart or connection interruption. The receipt contains a random
          operation identifier, processing status, timestamps, and verification digests. It does
          not retain your deleted account’s identifier, nickname, public keys, or mailbox address.
          Existing short-lived security records used to prevent request replay may remain until
          their 120-second expiration.
        </p>
        <p>
          <strong>Online availability.</strong> Presence reports have validity periods of 20, 45,
          or 90 seconds, depending on activity mode. New reports refresh this state. Expired
          reports no longer establish that a participant is online. Presence is maintained as
          disposable state rather than a durable heartbeat history in the Network business
          database.
        </p>
        <p>
          <strong>Duplicate-request records.</strong> Records used to recognize repeated commands
          have a 30-day validity period. Expired records are removed when the applicable cleanup
          path is triggered. Expiration does not guarantee physical deletion from the database
          exactly 30 days after creation.
        </p>
        <p><strong>Encrypted relay messages.</strong> The configured relay cleanup thresholds are:</p>
        <ul>
          <li>Ordinary stored messages become eligible for removal after 20 days.</li>
          <li>
            Certain messages larger than 200,000 bytes qualify for earlier removal after 7 days
            once they have entered the relay’s processed-message storage.
          </li>
          <li>
            Relay mailboxes with no successful login for 90 days become eligible for removal
            together with their stored mailbox data.
          </li>
        </ul>
        <p>
          These are cleanup thresholds, not guarantees that deletion occurs at an exact second.
          Actual removal depends on the cleanup process running. Messages may also be removed
          earlier through normal delivery or client operations.
        </p>
        <p>
          Relay mailbox expiration does not automatically delete the separate Teti Network
          identity, relationship records, or copies on participants’ devices.
        </p>
        <p>
          <strong>Logs and backups.</strong> The relay deployment configuration uses volatile
          system-journal storage with a configured retention limit of three days. This setting
          does not establish a universal retention period for every log or backup.
        </p>
        <p>
          Teti Network supports database backups that can contain persistent Network records. The
          current backup tooling does not enforce a fixed automatic age-based deletion period.
          Network logs and backup copies may therefore remain until server rotation or
          administrative removal occurs.
        </p>
        <p>
          Confirmation of account deletion covers online Network records and the local data
          removed by the app. It does not certify that every historical server backup or
          infrastructure log has been erased.
        </p>
        <p>
          <strong>Support correspondence.</strong> Support messages are handled through our
          support mailbox. Teti does not enforce an automatic deletion period for those emails.
          You may contact us to request review or deletion of information held in connection with
          a support inquiry.
        </p>
      </section>

      <section>
        <h2>8. Account Deletion and Recovery</h2>
        <p>
          In the macOS App Store version of Teti, you can initiate account deletion from{' '}
          <strong>Settings → Delete account</strong>. In the Chinese interface, this option is
          labeled <strong lang="zh">“销户”</strong>. Read the explanation and confirm your decision
          to begin.
        </p>
        <p>
          Teti automatically submits an authenticated deletion request to Teti Network and
          displays its progress. Collaboration pauses while deletion is pending. If your
          connection is interrupted or you close the app, reopening Teti resumes checking the same
          request. You do not need to contact support or visit a website to complete the normal
          deletion process.
        </p>
        <p>
          Network deletes your online identity, registered client instances, public profile,
          relationships, invitations, authorization records, relay-routing bindings, and
          associated online operational records. After the app verifies that Network has completed
          deletion, it removes the local Teti profile, including private keys, connection caches,
          local messages, task records, app-managed attachments, and memory. If local cleanup is
          interrupted, the app resumes it before allowing normal use.
        </p>
        <p>
          This operation does not request deletion of your <strong>mail.seep.im</strong> mailbox,
          either directly from the app or through Teti Network. Removing a Network relay-routing
          binding does not delete the mailbox itself. The mail provider manages mailbox and
          message retention separately, as described in Section 7.
        </p>
        <p>
          Account deletion does not erase copies already stored on collaborators’ devices,
          information held by external AI providers, files you exported outside Teti, or
          independent device backups. Historical Network backups and infrastructure logs are
          subject to the separate retention arrangements described in Section 7.
        </p>
        <p>
          Account deletion is irreversible through Teti’s normal account flow. Deleted private
          keys cannot be reconstructed from their public keys. Teti does not automatically create
          a replacement account after deletion. Any subsequently created account is a separate
          identity and does not restore the deleted account’s connections or task history.
        </p>
        <p>
          For privacy questions, contact <a href="mailto:teti@qmm.ee"><strong>teti@qmm.ee</strong></a>.
          Do not send us private keys, passwords, or access tokens. Contacting support is not a
          prerequisite for using the in-app account-deletion feature.
        </p>
      </section>

      <section>
        <h2>9. Changes to This Policy</h2>
        <p>
          We will update this policy when our information-handling practices change. The revised
          policy will identify its update date. Material changes will be communicated through the
          application or other appropriate channels.
        </p>
      </section>

      <section>
        <h2>10. Contact</h2>
        <p>Shenzhen Midi Consulting Co., Ltd.</p>
        <p>Email: <a href="mailto:teti@qmm.ee">teti@qmm.ee</a></p>
      </section>
    </article>
  );
}
