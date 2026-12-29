<?php
// A small .xlsx writer: one sheet, styled cells, frozen heading row. Every value is stored as plain text,
// so nothing a visitor types can run as a formula.
function xlsx_file(string $sheetName, array $rows, array $widths, int $freezeRows): string
{
    $x = fn($text) => htmlspecialchars(preg_replace('/[^\x09\x0A\x20-\x{D7FF}\x{E000}-\x{FFFD}\x{10000}-\x{10FFFF}]/u', '', (string) $text), ENT_XML1 | ENT_QUOTES, 'UTF-8');
    $columns = '';
    foreach ($widths as $i => $width) {
        $columns .= '<col min="' . ($i + 1) . '" max="' . ($i + 1) . '" width="' . $width . '" customWidth="1"/>';
    }
    $data = '';
    foreach ($rows as $r => $cells) {
        $data .= '<row r="' . ($r + 1) . '">';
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

    $sheet = "$head<worksheet xmlns=\"$main\"><sheetViews><sheetView workbookViewId=\"0\"><pane ySplit=\"$freezeRows\" topLeftCell=\"A" . ($freezeRows + 1)
        . "\" activePane=\"bottomLeft\" state=\"frozen\"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight=\"15\"/><cols>$columns</cols><sheetData>$data</sheetData></worksheet>";
    // Styles: 0 plain, 1 title, 2 table heading, 3 cell, 4 banded cell, 5 unread, 6 read
    $fill = fn($rgb) => "<fill><patternFill patternType=\"solid\"><fgColor rgb=\"FF$rgb\"/></patternFill></fill>";
    $xf = fn($font, $fillId, $border) => "<xf numFmtId=\"0\" fontId=\"$font\" fillId=\"$fillId\" borderId=\"$border\" xfId=\"0\" applyFont=\"1\" applyFill=\"1\" applyBorder=\"1\" applyAlignment=\"1\"><alignment vertical=\"top\" wrapText=\"" . ($border ? 1 : 0) . '"/></xf>';
    $side = fn($name) => "<$name style=\"thin\"><color rgb=\"FFD5DCE6\"/></$name>";
    $styles = "$head<styleSheet xmlns=\"$main\">"
        . '<fonts count="3"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="15"/><color rgb="FF002A58"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts>'
        . '<fills count="6"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>' . $fill('002A58') . $fill('F2F5F9') . $fill('FDEBCF') . $fill('E2F4E6') . '</fills>'
        . '<borders count="2"><border/><border>' . $side('left') . $side('right') . $side('top') . $side('bottom') . '</border></borders>'
        . '<cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="7">' . $xf(0, 0, 0) . $xf(1, 0, 0) . $xf(2, 2, 1) . $xf(0, 0, 1) . $xf(0, 3, 1) . $xf(0, 4, 1) . $xf(0, 5, 1) . '</cellXfs></styleSheet>';

    $path = tempnam(sys_get_temp_dir(), 'xlsx');
    $zip = new ZipArchive();
    $zip->open($path, ZipArchive::CREATE | ZipArchive::OVERWRITE);
    $zip->addFromString('[Content_Types].xml', "$head<Types xmlns=\"$pkg/content-types\"><Default Extension=\"rels\" ContentType=\"application/vnd.openxmlformats-package.relationships+xml\"/><Default Extension=\"xml\" ContentType=\"application/xml\"/><Override PartName=\"/xl/workbook.xml\" ContentType=\"$type.sheet.main+xml\"/><Override PartName=\"/xl/worksheets/sheet1.xml\" ContentType=\"$type.worksheet+xml\"/><Override PartName=\"/xl/styles.xml\" ContentType=\"$type.styles+xml\"/></Types>");
    $zip->addFromString('_rels/.rels', "$head<Relationships xmlns=\"$pkg/relationships\"><Relationship Id=\"rId1\" Type=\"$rel/officeDocument\" Target=\"xl/workbook.xml\"/></Relationships>");
    $zip->addFromString('xl/workbook.xml', "$head<workbook xmlns=\"$main\" xmlns:r=\"$rel\"><sheets><sheet name=\"" . $x($sheetName) . '" sheetId="1" r:id="rId1"/></sheets></workbook>');
    $zip->addFromString('xl/_rels/workbook.xml.rels', "$head<Relationships xmlns=\"$pkg/relationships\"><Relationship Id=\"rId1\" Type=\"$rel/worksheet\" Target=\"worksheets/sheet1.xml\"/><Relationship Id=\"rId2\" Type=\"$rel/styles\" Target=\"styles.xml\"/></Relationships>");
    $zip->addFromString('xl/worksheets/sheet1.xml', $sheet);
    $zip->addFromString('xl/styles.xml', $styles);
    $zip->close();
    $bytes = file_get_contents($path);
    unlink($path);
    return $bytes;
}
