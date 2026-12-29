<?php
// The notification the team receives. Tables and inline styles, so mail apps show it correctly.
function enquiry_email(array $data, string $siteName, string $received, string $logoSrc, string $tagline = ''): array
{
    $e = fn($text) => htmlspecialchars($text, ENT_QUOTES, 'UTF-8');
    $font = "font-family:'Instrument Sans',Arial,Helvetica,sans-serif";
    $navy = '#002A58';
    $sky = '#02DBE7';
    $labels = ['full_name' => 'Full name', 'company_name' => 'Company', 'email' => 'Email', 'phone' => 'Phone', 'service' => 'Service', 'project_location' => 'Project location'];
    $plain = '';
    foreach ($labels as $field => $label) {
        $plain .= "$label: {$data[$field]}\n";
    }
    $rows = '';
    foreach (['email', 'phone', 'project_location'] as $field) {
        $rows .= '<tr><td style="padding:10px 0;width:38%;border-bottom:1px solid #bfeef2;color:#4a6281;vertical-align:top">' . $labels[$field]
            . '</td><td align="right" style="padding:10px 0;border-bottom:1px solid #bfeef2;color:' . $navy . ';word-break:break-word">' . $e($data[$field]) . '</td></tr>';
    }
    preg_match_all('/(?:^|\s)(\p{L})/u', $data['full_name'], $letters);
    $initials = mb_strtoupper(implode('', array_slice($letters[1], 0, 2)));
    $table = '<table role="presentation" cellpadding="0" cellspacing="0" style="border-collapse:collapse';
    $logo = $logoSrc !== '' ? '<td width="56" style="padding-right:14px"><img src="' . $e($logoSrc) . '" width="52" height="52" alt="' . $e($siteName) . '" style="display:block;border:0"></td>' : '';
    $html = '<div style="margin:0;padding:20px 10px;background:#f2f5f9;' . $font . ';font-size:15px">'
        . $table . ';width:100%;max-width:560px;margin:0 auto;background:#ffffff">'
        . '<tr><td style="padding:18px 22px;background:' . $navy . ';border-bottom:4px solid ' . $sky . '">' . $table . '"><tr>' . $logo
        . '<td style="' . $font . '"><div style="color:#ffffff;font-size:22px;font-weight:bold">' . $e(mb_strtoupper($siteName)) . '</div>'
        . '<div style="color:' . $sky . ';font-size:12px">' . $e($tagline) . '</div></td></tr></table></td></tr>'
        . '<tr><td align="center" style="padding:24px 22px 0"><h1 style="margin:0 0 10px;color:' . $navy . ';font-size:21px">New enquiry received</h1>'
        . '<span style="display:inline-block;padding:6px 16px;border-radius:99px;background:' . $sky . ';color:' . $navy . ';font-size:13px;font-weight:bold">' . $e($data['service']) . '</span></td></tr>'
        . '<tr><td style="padding:20px 22px 24px">' . $table . ';margin-bottom:8px"><tr>'
        . '<td width="46" height="46" align="center" style="border-radius:23px;background:' . $navy . ';color:' . $sky . ';font-weight:bold">' . $e($initials) . '</td>'
        . '<td style="padding-left:12px"><div style="color:' . $navy . ';font-size:17px;font-weight:bold">' . $e($data['full_name']) . '</div>'
        . '<div style="color:#4a6281;font-size:13px">' . $e($data['company_name']) . '</div></td></tr></table>'
        . $table . ';width:100%;font-size:14px">' . $rows . '</table>'
        . '<p style="margin:18px 0 8px;color:#4a6281;font-size:13px">Message</p>'
        . '<div style="padding:14px 16px;background:#e6fbfd;border-left:4px solid ' . $sky . ';color:' . $navy . ';line-height:1.6;word-break:break-word">' . nl2br($e($data['message'])) . '</div>'
        . '<p style="margin:18px 0 0;text-align:center;color:#4a6281;font-size:12px">Received ' . $e($received) . ', Dubai time</p></td></tr>'
        . '<tr><td align="center" style="padding:14px 22px;background:' . $navy . ';border-top:3px solid ' . $sky . ';color:#ffffff;font-size:12px">Sent from the contact form on the ' . $e($siteName) . ' website</td></tr></table></div>';
    return ['subject' => "New enquiry received - $siteName", 'html' => $html, 'text' => $plain . "Message: {$data['message']}\nReceived: $received"];
}
