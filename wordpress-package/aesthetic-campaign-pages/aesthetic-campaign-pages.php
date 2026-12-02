<?php
/**
 * Plugin Name: A+ Esthetic Campaign Landing Pages
 * Description: Serves only the two approved standalone campaign landing pages, without replacing existing pages or changing theme, menus, or SEO metadata.
 * Version: 1.0.5
 * Author: A+ Esthetic
 */
if (!defined('ABSPATH')) { exit; }
function aplus_campaign_render_approved_pages() {
    $method = isset($_SERVER['REQUEST_METHOD']) ? $_SERVER['REQUEST_METHOD'] : '';
    if ($method !== 'GET' && $method !== 'HEAD') { return; }
    $path = wp_parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);
    $routes = array(
        '/kampagne/faltenbehandlung' => 'faltenbehandlung.html',
        '/kampagne/infusion' => 'infusion.html',
    );
    if (!is_string($path)) { return; }
    $key = rtrim($path, '/');
    if (!isset($routes[$key])) { return; }
    $file = plugin_dir_path(__FILE__) . 'pages/' . $routes[$key];
    if (!is_readable($file)) { return; }
    status_header(200);
    header('Content-Type: text/html; charset=UTF-8');
    header('X-Robots-Tag: noindex, nofollow', true);
    header('X-Content-Type-Options: nosniff', true);
    header('Referrer-Policy: no-referrer', true);
    if ($method === 'GET') { readfile($file); }
    exit;
}
add_action('template_redirect', 'aplus_campaign_render_approved_pages', -100);
