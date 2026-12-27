import { useEffect } from 'react';
import { Link, useLocation, type LinkProps } from 'react-router-dom';
import { BUSINESS } from '../data/siteData';

/**
 * Jumps instantly to the very top of the page whenever the route or search params change.
 */
export function ScrollToTop() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, search]);

  return null;
}

/**
 * Updates the browser tab title to "<Page Name> | Glow beauty studio".
 */
export function usePageTitle(pageTitle: string) {
  useEffect(() => {
    document.title = pageTitle
      ? `${pageTitle} | ${BUSINESS.name}`
      : BUSINESS.name;
  }, [pageTitle]);
}

/**
 * Link wrapper that guarantees scrolling to the very top even if the user
 * clicks a link pointing to the page they are already viewing.
 */
export function SmartLink({ to, onClick, ...props }: LinkProps) {
  const { pathname } = useLocation();

  const handleClick: React.MouseEventHandler<HTMLAnchorElement> = (event) => {
    const targetPath = typeof to === 'string' ? to.split('?')[0] : to.pathname;
    if (targetPath && targetPath === pathname) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
    onClick?.(event);
  };

  return <Link to={to} onClick={handleClick} {...props} />;
}
