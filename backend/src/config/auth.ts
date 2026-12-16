const jwtSecret = process.env.JWT_SECRET;
const jwtExpiresIn = Number(process.env.JWT_EXPIRES_IN);

if (!jwtSecret || Buffer.byteLength(jwtSecret, "utf8") < 32) {
    throw new Error("JWT_SECRET must contain at least 32 bytes.");
}

if (!Number.isSafeInteger(jwtExpiresIn) || jwtExpiresIn <= 0) {
    throw new Error("JWT_EXPIRES_IN must be a positive integer.");
}

export const authConfig = {
    jwtSecret,
    jwtExpiresIn,
    jwtAlgorithm: "HS256" as const
};