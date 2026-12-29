<?php
// Page keys and the actions each supports. Keep in step with frontend/src/admin/config/menu.js.
const ALL_ACTIONS = ['view', 'add', 'edit', 'delete'];
const PAGE_ACTIONS = [
    'dashboard' => ['view'],
    'enquiries' => ['view', 'edit'],
    'home' => ALL_ACTIONS,
    'about-us' => ALL_ACTIONS,
    'services' => ALL_ACTIONS,
    'projects' => ALL_ACTIONS,
    'contact-us' => ['view', 'edit'],
    'header' => ['view', 'edit'],
    'footer' => ['view', 'edit'],
    'floating-icons' => ALL_ACTIONS,
    'legal-pages' => ALL_ACTIONS,
];
const SEO_PAGES = ['home', 'about-us', 'services', 'projects', 'contact-us'];
