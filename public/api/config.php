<?php
// Configurações de Segurança do CMS LECASU
define('CMS_USER', 'admin@lecasu.co.mz');
// Palavra-passe predefinida: Lecasu@2026! (alterável pelo utilizador)
define('CMS_PASSWORD_HASH', password_hash('Lecasu@2026!', PASSWORD_BCRYPT));
define('CMS_SECRET_KEY', '9f4a8c2e71b6d3094a5f1c8e2d7b40a9c3e6f1b8d4a2c7e5f901b3d6a8c4e2f7');
define('DATA_FILE', __DIR__ . '/../data/site_content.json');
define('DATA_BACKUP_FILE', __DIR__ . '/../data/site_content_backup.json');
define('UPLOADS_DIR', __DIR__ . '/../uploads/');
