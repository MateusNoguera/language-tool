CREATE TRIGGER trg_radicals_validate_content_type
BEFORE INSERT OR UPDATE ON radicals
FOR EACH ROW
EXECUTE FUNCTION validate_content_type('radical');