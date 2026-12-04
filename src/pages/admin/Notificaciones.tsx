import { useAppStore } from '../../store'
import { formatDate } from '../../utils'

export default function AdminNotificaciones() {
  const { currentUser, state, markNotificationRead, markAllNotificationsRead } = useAppStore()
  const items = state.notifications
    .filter((n) => n.userId === currentUser?.id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  const unread = items.filter((n) => !n.read).length

  return (
    <div>
      <div className="section-header">
        <h1 className="page-title" style={{ marginBottom: 0 }}>Notificaciones</h1>
        {unread > 0 && (
          <button type="button" className="link-btn" onClick={() => currentUser && markAllNotificationsRead(currentUser.id)}>
            Marcar leídas
          </button>
        )}
      </div>

      <div className="notif-list">
        {items.length === 0 && <div className="empty-state"><p>No tienes notificaciones.</p></div>}
        {items.map((n) => (
          <button
            key={n.id}
            type="button"
            className={`notif-card ${n.read ? '' : 'unread'} notif-${n.type}`}
            onClick={() => markNotificationRead(n.id)}
          >
            <div className="notif-card-top">
              <span className="notif-title">{n.title}</span>
              {!n.read && <span className="notif-unread-dot" aria-label="Sin leer" />}
            </div>
            <p className="notif-message">{n.message}</p>
            <span className="notif-date">{formatDate(n.date)}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
