<?php
/**
 * Plugin Name: A+ Esthetic Natural Elegance Homepage
 * Description: Reversible homepage-only hero replacement using the approved Natural Elegance artwork.
 * Version: 1.0.1
 * Author: A+ Esthetic
 */
if (!defined('ABSPATH')) { exit; }

function ae_ne_hero_replace($html) {
    if (!is_string($html) || strpos($html, 'aesthetic-snapshot-root') === false ||
        strpos($html, 'id="ae-natural-elegance"') !== false) { return $html; }
    $fragment = file_get_contents(__DIR__ . '/hero.html');
    if (!$fragment || strpos($fragment, 'id="ae-natural-elegance"') === false) { return $html; }
    $pattern = '~<section\b[^>]*\bclass=["\'][^"\']*(?<![\w-])hero(?![\w-])[^"\']*["\'][^>]*>.*?</section>~is';
    if (preg_match_all($pattern, $html) !== 1) { return $html; }
    $replacement = preg_replace_callback($pattern, static function () use ($fragment) { return $fragment; }, $html, 1);
    return is_string($replacement) ? $replacement : $html;
}

add_action('template_redirect', static function () {
    if (is_admin() || !is_front_page() || (int)get_queried_object_id() !== 4839 ||
        is_feed() || is_preview() || (defined('REST_REQUEST') && REST_REQUEST)) { return; }
    ob_start('ae_ne_hero_replace');
}, 0);

function ae_ne_hero_purge() {
    clean_post_cache(4839);
    if (function_exists('rocket_clean_post')) { rocket_clean_post(4839); }
    if (function_exists('rocket_clean_home')) { rocket_clean_home(); }
}
register_activation_hook(__FILE__, 'ae_ne_hero_purge');
register_deactivation_hook(__FILE__, 'ae_ne_hero_purge');

// Refresh cached homepage once after a successful plugin upgrade.
add_action('init', static function () {
    if (get_option('ae_ne_hero_cache_version') !== '1.0.1') {
        update_option('ae_ne_hero_cache_version', '1.0.1', false);
        ae_ne_hero_purge();
    }
}, 20);
