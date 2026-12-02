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
      <p className="policy-date">Last updated: <time dateTime="2026-12-02">December 2, 2026</time></p>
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
          <strong>Network identity and relationship records.</strong> Identity records, registered
          client instances, public profiles, relay bindings, relationship records, and associated
          audit records are stored persistently. The current implementation does not apply a
          general automatic age-based deletion rule to these records. They may remain until an
          administrative deletion or cleanup process removes them. Revoking a connection or client
          does not necessarily erase its historical record.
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
          <strong>Support correspondence.</strong> Support messages are handled through our
          support mailbox. Teti does not enforce an automatic deletion period for those emails.
          You may contact us to request review or deletion of information held in connection with
          a support inquiry.
        </p>
      </section>

      <section>
        <h2>8. Local Reset, Account Deletion, and Recovery</h2>
        <p>
          The current application provides a local reset operation that removes the local Teti
          profile, including local credentials, connection caches, messages, tasks, and memory.
        </p>
        <p>
          Local reset does not delete the server-side Teti Network identity or associated Network
          records. The current application does not provide a complete in-app server-side account
          deletion workflow.
        </p>
        <p>
          For requests concerning information held by us, contact{' '}
          <a href="mailto:teti@qmm.ee">teti@qmm.ee</a>. We may need information sufficient to
          verify your relationship to the relevant identity. Do not send us your private keys.
        </p>
        <p>
          If your private keys are permanently deleted and no usable backup or other authorized
          copy remains, access to the corresponding identity may be permanently lost. A public key
          cannot be used to reconstruct its missing private key.
        </p>
        <p>
          Deleting local data does not automatically remove information already held by
          collaborators, external AI providers, or independent backups.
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
