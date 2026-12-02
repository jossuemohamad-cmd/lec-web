<?php
// Configurações de Segurança do CMS LECASU
define('CMS_USER', 'admin@lecasu.co.mz');
// Palavra-passe predefinida: Lecasu@2026! (alterável pelo utilizador)
define('CMS_PASSWORD_HASH', password_hash('Lecasu@2026!', PASSWORD_BCRYPT));
define('CMS_SECRET_KEY', 'lecasu_cms_auth_secret_token_2026_xyz');
define('DATA_FILE', __DIR__ . '/../data/site_content.json');
define('DATA_BACKUP_FILE', __DIR__ . '/../data/site_content_backup.json');
define('UPLOADS_DIR', __DIR__ . '/../uploads/');
