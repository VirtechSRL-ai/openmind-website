export function capture(event, properties) {
  if (typeof window !== "undefined" && window.siteChoices?.analytics && window.posthog?.__loaded && window.posthog?.capture) {
    window.posthog.capture(event, properties);
  }
}
