# 📧 Plantillas de Email - 1decien

Este directorio contiene todas las plantillas HTML de email personalizadas para Supabase Auth.

## 📁 Estructura de Archivos

| # | Archivo | Tipo | Descripción |
|---|---------|------|-------------|
| 01 | `01-confirm-signup.html` | **Auth** | Confirmación de registro |
| 02 | `02-reset-password.html` | **Auth** | Recuperación de contraseña |
| 03 | `03-magic-link.html` | **Auth** | Enlace mágico de acceso |
| 04 | `04-change-email.html` | **Auth** | Confirmación de cambio de email |
| 05 | `05-invite-user.html` | **Auth** | Invitación de usuario |
| 06 | `06-password-changed.html` | **Seguridad** | Notificación: contraseña cambiada |
| 07 | `07-email-changed.html` | **Seguridad** | Notificación: email cambiado |
| 08 | `08-phone-changed.html` | **Seguridad** | Notificación: teléfono cambiado |
| 09 | `09-identity-linked.html` | **Seguridad** | Notificación: proveedor vinculado |
| 10 | `10-identity-unlinked.html` | **Seguridad** | Notificación: proveedor desvinculado |
| 11 | `11-mfa-added.html` | **Seguridad** | Notificación: 2FA activado |
| 12 | `12-mfa-removed.html` | **Seguridad** | Notificación: 2FA desactivado |

## 🎨 Diseño

Todas las plantillas siguen el branding de 1decien:

- **Fondo oscuro:** `#1d1d1b`
- **Gradiente tarjeta:** `#2a2a28` → `#232321`
- **Color primario (cyan):** `#00d8c3`
- **Botones:** Gradiente cyan con border-radius `50px`
- **Tipografía:** Arial, Helvetica, sans-serif
- **Logo:** `https://1decien.com/Logo/Logo-horizontal_1.png`

## 🔧 Cómo Usar en Supabase

### Plantillas de Auth (01-05)

1. Ve a **Supabase Dashboard** → **Authentication** → **Email Templates**
2. Selecciona la plantilla a personalizar
3. Copia el contenido HTML del archivo correspondiente
4. Pega en el campo "Body" (HTML)
5. Configura el **Subject** según el comentario al inicio del archivo
6. Guarda cambios

### Notificaciones de Seguridad (06-12)

1. Ve a **Supabase Dashboard** → **Authentication** → **Email Templates** → **Security Notifications**
2. Activa las notificaciones que desees
3. Personaliza cada una copiando el HTML correspondiente

## 📝 Variables Disponibles

Supabase reemplaza automáticamente estas variables:

| Variable | Descripción |
|----------|-------------|
| `{{ .ConfirmationURL }}` | URL de confirmación/acción |
| `{{ .Email }}` | Email del usuario |
| `{{ .SentAt }}` | Fecha/hora de envío |
| `{{ .Provider }}` | Proveedor OAuth (Google, Facebook, etc.) |
| `{{ .Phone }}` | Número de teléfono |

## ⚠️ Notas Importantes

1. **Logo:** Asegúrate de que `Logo-horizontal_1.png` esté accesible en `https://1decien.com/Logo/`
2. **Testing:** Usa la función "Send test email" en Supabase antes de activar
3. **Soporte:** El email `soporte@1decien.com` debe estar configurado
- **Mobile:** Las plantillas son responsive y funcionan en todos los clientes de email
5. **Sin emojis:** Se eliminaron emojis para máxima compatibilidad con clientes de email

## 🚀 Proyecto

- **URL Supabase:** `https://hzmldigrgcwylmjqiajv.supabase.co`
- **Site URL:** `https://1decien.com`
- **Redirect URLs:** `https://1decien.com/*`
