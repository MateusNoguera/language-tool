CREATE FUNCTION protect_content_item_type()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    IF NEW.content_type_id IS DISTINCT FROM OLD.content_type_id THEN
        RAISE EXCEPTION 'The content type of an existing content item cannot be changed.'
            USING ERRCODE = '23514';
    END IF;

    RETURN NEW;
END;
$$;

CREATE TRIGGER trg_content_items_protect_type
BEFORE UPDATE ON content_items
FOR EACH ROW
EXECUTE FUNCTION protect_content_item_type();

CREATE FUNCTION protect_content_type_code()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    IF NEW.code IS DISTINCT FROM OLD.code THEN
        RAISE EXCEPTION 'An existing content type code cannot be changed.'
            USING ERRCODE = '23514';
    END IF;

    RETURN NEW;
END;
$$;

CREATE TRIGGER trg_content_types_protect_code
BEFORE UPDATE ON content_types
FOR EACH ROW
EXECUTE FUNCTION protect_content_type_code();