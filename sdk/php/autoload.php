<?php

declare(strict_types=1);

/*
 * Dependency-free autoloader: `require __DIR__ . '/autoload.php';`.
 * Composer users get the same mapping from composer.json instead.
 */
spl_autoload_register(static function (string $class): void {
    $prefix = 'ERDesigns\\ReportClient\\';
    if (!str_starts_with($class, $prefix)) {
        return;
    }
    $relative = substr($class, strlen($prefix));
    $path = __DIR__ . '/src/' . str_replace('\\', '/', $relative) . '.php';
    if (is_file($path)) {
        require $path;
    }
});
