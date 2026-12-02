import {useI18n} from '../i18n';
import {Logo} from './Logo';
import {SiteLink} from './SiteLink';

export function Footer() {
  const {t} = useI18n();

  return (
    <footer className="site-footer">
      <Logo size="header" withWordmark />
      <nav aria-label={t('aria.footerNavigation')}>
        <SiteLink href="/support">{t('footer.support')}</SiteLink>
        <SiteLink href="/privacy">{t('footer.privacy')}</SiteLink>
        <a href="https://github.com/midimily/teti-site" rel="noreferrer" target="_blank">
          {t('footer.github')}
        </a>
      </nav>
    </footer>
  );
}
