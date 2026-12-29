<?php
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/footer.php';

require_method('GET');
require_permission('footer');
json_response(['success' => true, 'footer' => footer_data()]);
