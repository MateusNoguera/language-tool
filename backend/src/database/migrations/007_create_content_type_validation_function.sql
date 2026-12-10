CREATE FUNCTION validate_content_type()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    expected_type TEXT := TG_ARGV[0];
    actual_type TEXT;
BEGIN
    SELECT ct.code
    INTO actual_type
    FROM content_items AS ci
    INNER JOIN content_types AS ct ON ct.id = ci.content_type_id
    WHERE ci.id = NEW.content_id;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Content item % does not exist.', NEW.content_id
            USING ERRCODE = '23503';
    END IF;

    IF actual_type IS DISTINCT FROM expected_type THEN
        RAISE EXCEPTION 'Invalid content type for content item %. Expected: %, received: %.',
            NEW.content_id, expected_type, actual_type
            USING ERRCODE = '23514';
    END IF;

    RETURN NEW;
END;
$$;