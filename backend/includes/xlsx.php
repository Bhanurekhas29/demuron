<?php
// A small .xlsx writer: one sheet, styled cells, frozen heading row. Every value is stored as plain text,
// so nothing a visitor types can run as a formula.
// $extra: 'merge' => cell ranges, 'heights' => [row => points], 'logo' => picture shown in the top left corner
function xlsx_file(string $sheetName, array $rows, array $widths, int $freezeRows, array $extra = []): string
{
    $x = fn($text) => htmlspecialchars(preg_replace('/[^\x09\x0A\x20-\x{D7FF}\x{E000}-\x{FFFD}\x{10000}-\x{10FFFF}]/u', '', (string) $text), ENT_XML1 | ENT_QUOTES, 'UTF-8');
    $columns = '';
    foreach ($widths as $i => $width) {
        $columns .= '<col min="' . ($i + 1) . '" max="' . ($i + 1) . '" width="' . $width . '" customWidth="1"/>';
    }
    $data = '';
    foreach ($rows as $r => $cells) {
        $height = $extra['heights'][$r + 1] ?? null;
        $data .= '<row r="' . ($r + 1) . '"' . ($height ? " ht=\"$height\" customHeight=\"1\"" : '') . '>';
        foreach ($cells as $c => [$value, $style]) {
            $data .= '<c r="' . chr(65 + $c) . ($r + 1) . '" s="' . $style . '" t="inlineStr"><is><t xml:space="preserve">' . $x($value) . '</t></is></c>';
        }
        $data .= '</row>';
    }
    $head = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
    $main = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
    $rel = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
    $pkg = 'http://schemas.openxmlformats.org/package/2006';
    $type = 'application/vnd.openxmlformats-officedocument.spreadsheetml';

    $merges = '';
    foreach ($extra['merge'] ?? [] as $range) {
        $merges .= "<mergeCell ref=\"$range\"/>";
    }
    if ($merges !== '') $merges = '<mergeCells count="' . count($extra['merge']) . "\">$merges</mergeCells>";
    $logo = $extra['logo'] ?? null;
    $drawing = $logo ? '<drawing r:id="rId1"/>' : '';

    $sheet = "$head<worksheet xmlns=\"$main\" xmlns:r=\"$rel\"><sheetViews><sheetView workbookViewId=\"0\"><pane ySplit=\"$freezeRows\" topLeftCell=\"A" . ($freezeRows + 1)
        . "\" activePane=\"bottomLeft\" state=\"frozen\"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight=\"15\"/><cols>$columns</cols><sheetData>$data</sheetData>$merges<pageMargins left=\"0.3\" right=\"0.3\" top=\"0.5\" bottom=\"0.5\" header=\"0\" footer=\"0\"/><pageSetup paperSize=\"9\" orientation=\"landscape\" fitToHeight=\"0\"/>$drawing</worksheet>";
    $sheet = str_replace('<sheetViews>', '<sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><sheetViews>', $sheet);
    // Styles: 0 plain, 1 title, 2 table heading, 3 cell, 4 banded cell, 5 unread, 6 read, 7 read banded, 8 subtitle, 9 summary
    $navy = '002A58';
    $sky = '02DBE7';
    $fill = fn($rgb) => "<fill><patternFill patternType=\"solid\"><fgColor rgb=\"FF$rgb\"/></patternFill></fill>";
    $font = fn($rgb, $size = 11, $bold = false) => '<font>' . ($bold ? '<b/>' : '') . "<sz val=\"$size\"/><color rgb=\"FF$rgb\"/><name val=\"Calibri\"/></font>";
    $side = fn($name, $rgb = 'B5E6EC', $style = 'thin') => "<$name style=\"$style\"><color rgb=\"FF$rgb\"/></$name>";
    $box = fn($bottom) => '<border>' . $side('left') . $side('right') . $side('top') . $bottom . '</border>';
    $xf = fn($fontId, $fillId, $border, $vertical = 'top', $horizontal = '', $wrap = true) => "<xf numFmtId=\"0\" fontId=\"$fontId\" fillId=\"$fillId\" borderId=\"$border\" xfId=\"0\" applyFont=\"1\" applyFill=\"1\" applyBorder=\"1\" applyAlignment=\"1\"><alignment vertical=\"$vertical\""
        . ($horizontal ? " horizontal=\"$horizontal\"" : '') . ' wrapText="' . ($wrap ? 1 : 0) . '"/></xf>';
    // Fonts: 0 navy, 1 white title, 2 white bold, 3 navy bold, 4 sky
    $fonts = [$font($navy), $font('FFFFFF', 18, true), $font('FFFFFF', 11, true), $font($navy, 11, true), $font($sky)];
    // Fills from 2: navy, pale band, sky, pale sky
    $fills = ['<fill><patternFill patternType="none"/></fill>', '<fill><patternFill patternType="gray125"/></fill>', $fill($navy), $fill('F1FCFD'), $fill($sky), $fill('E6FBFD')];
    $borders = ['<border/>', $box($side('bottom')), $box($side('bottom', $sky, 'medium')), '<border><bottom style="thick"><color rgb="FF' . $sky . '"/></bottom></border>'];
    $formats = [
        $xf(0, 0, 0, 'top', '', false), $xf(1, 2, 0, 'center', '', false), $xf(2, 2, 2, 'center'),
        $xf(0, 0, 1), $xf(0, 3, 1), $xf(3, 4, 1, 'top', 'center'), $xf(3, 0, 1, 'top', 'center'), $xf(3, 3, 1, 'top', 'center'),
        $xf(4, 2, 3, 'center', '', false), $xf(3, 5, 0, 'center', '', false),
    ];
    $list = fn($tag, $items) => "<$tag count=\"" . count($items) . '">' . implode('', $items) . "</$tag>";
    $styles = "$head<styleSheet xmlns=\"$main\">" . $list('fonts', $fonts) . $list('fills', $fills) . $list('borders', $borders)
        . '<cellStyleXfs count="1"><xf/></cellStyleXfs>' . $list('cellXfs', $formats) . '</styleSheet>';

    $path = tempnam(sys_get_temp_dir(), 'xlsx');
    $zip = new ZipArchive();
    $zip->open($path, ZipArchive::CREATE | ZipArchive::OVERWRITE);
    $zip->addFromString('[Content_Types].xml', "$head<Types xmlns=\"$pkg/content-types\"><Default Extension=\"rels\" ContentType=\"application/vnd.openxmlformats-package.relationships+xml\"/><Default Extension=\"xml\" ContentType=\"application/xml\"/><Default Extension=\"png\" ContentType=\"image/png\"/><Default Extension=\"jpg\" ContentType=\"image/jpeg\"/><Default Extension=\"gif\" ContentType=\"image/gif\"/>" . ($logo ? "<Override PartName=\"/xl/drawings/drawing1.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.drawing+xml\"/>" : '') . "<Override PartName=\"/xl/workbook.xml\" ContentType=\"$type.sheet.main+xml\"/><Override PartName=\"/xl/worksheets/sheet1.xml\" ContentType=\"$type.worksheet+xml\"/><Override PartName=\"/xl/styles.xml\" ContentType=\"$type.styles+xml\"/></Types>");
    $zip->addFromString('_rels/.rels', "$head<Relationships xmlns=\"$pkg/relationships\"><Relationship Id=\"rId1\" Type=\"$rel/officeDocument\" Target=\"xl/workbook.xml\"/></Relationships>");
    $zip->addFromString('xl/workbook.xml', "$head<workbook xmlns=\"$main\" xmlns:r=\"$rel\"><sheets><sheet name=\"" . $x($sheetName) . '" sheetId="1" r:id="rId1"/></sheets></workbook>');
    $zip->addFromString('xl/_rels/workbook.xml.rels', "$head<Relationships xmlns=\"$pkg/relationships\"><Relationship Id=\"rId1\" Type=\"$rel/worksheet\" Target=\"worksheets/sheet1.xml\"/><Relationship Id=\"rId2\" Type=\"$rel/styles\" Target=\"styles.xml\"/></Relationships>");
    $zip->addFromString('xl/worksheets/sheet1.xml', $sheet);
    $zip->addFromString('xl/styles.xml', $styles);
    if ($logo) {
        // A 52 pixel picture, a little inside the top left cell
        [$w, $h] = getimagesize($logo);
        $cy = 52 * 9525;
        $cx = (int) round($cy * $w / $h);
        $ext = strtolower(pathinfo($logo, PATHINFO_EXTENSION));
        $draw = 'http://schemas.openxmlformats.org/drawingml/2006';
        $zip->addFromString('xl/worksheets/_rels/sheet1.xml.rels', "$head<Relationships xmlns=\"$pkg/relationships\"><Relationship Id=\"rId1\" Type=\"$rel/drawing\" Target=\"../drawings/drawing1.xml\"/></Relationships>");
        $zip->addFromString('xl/drawings/_rels/drawing1.xml.rels', "$head<Relationships xmlns=\"$pkg/relationships\"><Relationship Id=\"rId1\" Type=\"$rel/image\" Target=\"../media/logo.$ext\"/></Relationships>");
        $zip->addFromString('xl/drawings/drawing1.xml', "$head<xdr:wsDr xmlns:xdr=\"$draw/spreadsheetDrawing\" xmlns:a=\"$draw/main\" xmlns:r=\"$rel\">"
            . "<xdr:oneCellAnchor><xdr:from><xdr:col>0</xdr:col><xdr:colOff>66675</xdr:colOff><xdr:row>0</xdr:row><xdr:rowOff>66675</xdr:rowOff></xdr:from><xdr:ext cx=\"$cx\" cy=\"$cy\"/>"
            . '<xdr:pic><xdr:nvPicPr><xdr:cNvPr id="1" name="Logo"/><xdr:cNvPicPr/></xdr:nvPicPr><xdr:blipFill><a:blip r:embed="rId1"/><a:stretch><a:fillRect/></a:stretch></xdr:blipFill>'
            . "<xdr:spPr><a:xfrm><a:off x=\"0\" y=\"0\"/><a:ext cx=\"$cx\" cy=\"$cy\"/></a:xfrm><a:prstGeom prst=\"rect\"><a:avLst/></a:prstGeom></xdr:spPr></xdr:pic><xdr:clientData/></xdr:oneCellAnchor></xdr:wsDr>");
        $zip->addFile($logo, "xl/media/logo.$ext");
    }
    $zip->close();
    $bytes = file_get_contents($path);
    unlink($path);
    return $bytes;
}
