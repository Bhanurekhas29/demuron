<?php
// The notification the team receives. Tables and inline styles, so mail apps show it correctly.
function enquiry_email(array $data, string $siteName, string $received, string $logoSrc): array
{
    $e = fn($text) => htmlspecialchars($text, ENT_QUOTES, 'UTF-8');
    $font = "font-family:'Instrument Sans',Arial,Helvetica,sans-serif";
    $labels = ['full_name' => 'Full name', 'company_name' => 'Company', 'email' => 'Email', 'phone' => 'Phone', 'service' => 'Service', 'project_location' => 'Project location'];
    $rows = $plain = '';
    foreach ($labels as $field => $label) {
        $rows .= '<tr><td style="padding:10px 0;width:38%;border-bottom:1px solid #e6ebf2;color:#6b7a90;vertical-align:top">' . $label
            . '</td><td style="padding:10px 0;border-bottom:1px solid #e6ebf2;color:#002A58;font-weight:bold;word-break:break-word">' . $e($data[$field]) . '</td></tr>';
        $plain .= "$label: {$data[$field]}\n";
    }
    $logo = $logoSrc !== '' ? '<td width="56" style="padding-right:14px"><img src="' . $e($logoSrc) . '" width="52" height="52" alt="" style="display:block"></td>' : '';
    $html = '<div style="margin:0;padding:20px 10px;background:#f2f5f9;' . $font . ';font-size:15px">'
        . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;border-collapse:collapse;background:#ffffff">'
        . '<tr><td style="padding:18px 22px;background:#002A58;border-bottom:4px solid #F2A93B"><table role="presentation" cellpadding="0" cellspacing="0"><tr>' . $logo
        . '<td style="color:#ffffff;font-size:22px;font-weight:bold;' . $font . '">' . $e($siteName) . '</td></tr></table></td></tr>'
        . '<tr><td style="padding:22px"><h1 style="margin:0 0 12px;color:#002A58;font-size:20px">New enquiry received</h1>'
        . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-size:15px">' . $rows . '</table>'
        . '<p style="margin:20px 0 8px;color:#6b7a90">Message</p>'
        . '<div style="padding:14px 16px;background:#f2f5f9;border-left:4px solid #F2A93B;color:#1b2b44;line-height:1.6;word-break:break-word">' . nl2br($e($data['message'])) . '</div>'
        . '<p style="margin:18px 0 0;color:#8290a3;font-size:13px">Received ' . $e($received) . '</p></td></tr>'
        . '<tr><td style="padding:14px 22px;background:#f7f9fc;color:#8290a3;font-size:12px">Sent from the contact form on the ' . $e($siteName) . ' website.</td></tr></table></div>';
    return ['subject' => "New enquiry received - $siteName", 'html' => $html, 'text' => $plain . "Message: {$data['message']}\nReceived: $received"];
}
