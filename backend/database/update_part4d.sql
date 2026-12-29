ALTER TABLE page_cards ADD COLUMN featured TINYINT(1) NOT NULL DEFAULT 0;
UPDATE page_cards SET featured = 1 WHERE id IN (201, 202, 203);
