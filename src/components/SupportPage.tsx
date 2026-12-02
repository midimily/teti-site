import {usePageMetadata} from '../lib/pageMetadata';

export function SupportPage() {
  usePageMetadata(
    'TetiBot Support',
    'Contact TetiBot Support for help with installation, account setup, connections, or collaboration tasks.',
    '/support',
  );

  return (
    <article className="information-page" lang="en" aria-labelledby="support-title">
      <h1 id="support-title">TetiBot Support</h1>
      <p>For help with installation, account setup, connections, or collaboration tasks, contact:</p>
      <a className="support-email" href="mailto:teti@qmm.ee">teti@qmm.ee</a>

      <h2>When reporting an issue, please include:</h2>
      <ul>
        <li>Your TetiBot version.</li>
        <li>Your macOS version and Mac model.</li>
        <li>A description of the problem.</li>
        <li>Steps to reproduce it.</li>
        <li>The error message or a screenshot, if available.</li>
      </ul>
      <p className="support-note">
        Please remove passwords, access tokens, private keys, and private task content before
        sending diagnostic information.
      </p>
    </article>
  );
}
