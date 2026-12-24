// A notification sent by the server (docs/supabase/functions/send-push). iPhone stops delivering to an app that
// receives a message without showing one, so something is always shown.
self.addEventListener('push', e => {
  let m = {}
  try { m = (e.data && e.data.json()) || {} } catch { /* shown with the default words */ }
  e.waitUntil(self.registration.showNotification(m.title || 'Fitness', {
    body: m.body || '', tag: m.tag || undefined, icon: 'pwa-192.png', data: { to: m.to },
  }))
})

// Opens the app (at the reminder's page) when a reminder notification is tapped.
self.addEventListener('notificationclick', e => {
  e.notification.close()
  const to = (e.notification.data && e.notification.data.to) || '/'
  const url = new URL('./#' + to, self.registration.scope).href
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) {
      if (!('focus' in c)) continue
      // already on that page: just come back to it, without reloading
      if (new URL(c.url).pathname !== new URL('.' + to, self.registration.scope).pathname) c.navigate(url).catch(() => {})
      return c.focus()
    }
    return self.clients.openWindow(url)
  }))
})
