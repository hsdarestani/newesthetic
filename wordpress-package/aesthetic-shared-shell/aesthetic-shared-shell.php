<?php
/**
 * Plugin Name: A+ Esthetic Shared Page Shell
 * Description: Reuses the homepage snapshot shell for the Treatment Finder and removes the homepage trust-to-philosophy gap.
 * Version: 1.0.1
 * Author: A+ Esthetic
 */
if (!defined('ABSPATH')) { exit; }

function ae_shared_finder_snapshot($home, $finder) {
    if (!is_string($home) || !is_string($finder) || strpos($finder, 'id="aesthetic-finder-root"') === false) { return ''; }
    if (!preg_match('~<head\b[^>]*>(.*?)</head>~is', $home, $head) ||
        !preg_match('~<body\b[^>]*>(.*?)</body>~is', $home, $body)) { return ''; }
    // Preserve the actual production snapshot header and footer, not a second hand-built navigation.
    if (!preg_match('~<header\b[^>]*>.*?</header>~is', $body[1], $header) ||
        !preg_match('~<footer\b[^>]*>.*?</footer>~is', $body[1], $footer)) { return ''; }
    $nav = preg_replace('~href=(["\'])#([^"\']+)\1~i', 'href=$1/#$2$1', $header[0]);
    $nav = str_replace('href="/#top"', 'href="/"', $nav);
    // Keep Finder's existing HTML, JavaScript and booking mappings unchanged.
    $finder = preg_replace('~<!--\s*/?wp:html\s*-->~i', '', $finder);
    // Reuse all snapshot CSS, but don't duplicate homepage SEO or page-specific scripts.
    preg_match_all('~<style\b[^>]*>.*?</style>|<link\b[^>]*rel=["\'][^"\']*stylesheet[^"\']*["\'][^>]*>~is', $head[1], $styles);
    $css = implode("\n", $styles[0]);
    $overrides = file_get_contents(__DIR__ . '/finder-shell.css');
    if ($overrides === false) { return ''; }
    return '<!doctype html><html lang="de"><head>' . $css . '<style id="ae-shared-shell-css">' . $overrides . '</style></head><body>' . $nav . '<main id="ae-shared-finder-main">' . $finder . '</main>' . $footer[0] . '</body></html>';
}

add_action('wp', static function () {
    if (is_admin() || !is_page(11710) || is_preview() || is_feed() || (defined('REST_REQUEST') && REST_REQUEST)) { return; }
    $home = get_post_meta(4839, '_aesthetic_snapshot_html', true);
    $page = get_post(11710);
    if (!$page || !$home) { return; }
    $snapshot = ae_shared_finder_snapshot($home, $page->post_content);
    $template = locate_template('aesthetic-snapshot.php');
    if (!$snapshot || !$template) { return; }
    // Read-only, request-local virtual snapshot: no edits to page data or SEO metadata.
    add_filter('get_post_metadata', static function ($value, $id, $key, $single) use ($snapshot) {
        if ((int)$id === 11710 && $key === '_aesthetic_snapshot_html') { return array($snapshot); }
        return $value;
    }, 99, 4);
    add_filter('template_include', static function ($original) use ($template) { return $template; }, 999);
}, 1);

add_action('wp_head', static function () {
    if (!is_front_page() || (int)get_queried_object_id() !== 4839) { return; }
    echo '<style id="ae-home-gap-fix">body.aesthetic-route-home .aesthetic-snapshot-root main > section.trust{margin-bottom:0!important}body.aesthetic-route-home .aesthetic-snapshot-root main > section.trust + section.philosophy{margin-top:0!important}</style>';
}, 999);

function ae_shared_purge() {
    foreach (array(4839,11710) as $id) {
        clean_post_cache($id);
        if (function_exists('rocket_clean_post')) { rocket_clean_post($id); }
    }
    if (function_exists('rocket_clean_home')) { rocket_clean_home(); }
}
register_activation_hook(__FILE__, 'ae_shared_purge');
register_deactivation_hook(__FILE__, 'ae_shared_purge');

// Prevent delayed-script optimizers from postponing the shared mobile menu.
// Preserve the theme's single existing handler; no duplicate event listener.
add_action('template_redirect', static function () {
    if (!is_page(11710) || is_admin() || is_preview()) { return; }
    ob_start(static function ($html) {
        return preg_replace_callback('~<script\b([^>]*\bid=["\']aesthetic-mobile-menu-js["\'][^>]*)>~i', static function ($m) {
            return '<script' . $m[1] . ' data-nowprocket data-no-optimize="1">';
        }, $html);
    });
}, -100);
add_action('init', static function () {
    if (get_option('ae_shared_shell_version') !== '1.0.1') {
        update_option('ae_shared_shell_version', '1.0.1', false);
        ae_shared_purge();
    }
}, 20);
