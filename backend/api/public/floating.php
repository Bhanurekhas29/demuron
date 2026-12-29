<?php
// Public: the floating buttons. Details of a hidden button are not sent.
require_once dirname(__DIR__, 2) . '/includes/bootstrap.php';
require_once dirname(__DIR__, 2) . '/includes/floating.php';

require_method('GET');
$data = floating_data();
if (!$data['show_whatsapp']) $data['whatsapp_number'] = $data['whatsapp_message'] = '';
if (!$data['show_call']) $data['phone'] = '';
if (!$data['show_email']) $data['email'] = $data['email_subject'] = $data['email_body'] = '';
json_response(['success' => true, 'floating' => $data]);
