import { router, type Href } from 'expo-router';

/** Clears the stack so the back gesture can't return to a finished step. */
export function resetTo(href: Href): void {
  if (router.canDismiss()) router.dismissAll();
  router.replace(href);
}
export function goBack(): void {
  if (router.canGoBack()) router.back();
  else router.replace('/home');
}
