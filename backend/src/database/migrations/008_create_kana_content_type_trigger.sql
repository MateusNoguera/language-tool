CREATE TRIGGER trg_kana_validate_content_type
BEFORE INSERT OR UPDATE ON kana
FOR EACH ROW
EXECUTE FUNCTION validate_content_type('kana');