import { z } from "zod";

// creating schemas for stringd
const mySchema = z.string();

// parsing
mySchema.parse("Debbie"); // => "Debbie"
mySchema.parse(23); // => throws ZodError

// "safe" parsing (doesn't throw error if validation fails)
mySchema.safeParse("Debbie"); // => {succes: true; data: "Debbie"}
mySchema.parse(23); // => {sucess: false, error: ZodError}

const schema = z.coerce.string();
schema.parse("Debbie"); // => "Debbie"
schema.parse(23); // => "23"
schema.parse(true); // => "true"
