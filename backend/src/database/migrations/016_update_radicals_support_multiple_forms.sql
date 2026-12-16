ALTER TABLE radicals
    DROP CONSTRAINT radicals_kangxi_number_key,
    ADD COLUMN notes_pt TEXT,
    ADD COLUMN notes_en TEXT;