import { postSchema } from "@/schemas/postSchema";

describe("postSchema — valid data", () => {
  it("passes with correct values", () => {
    const result = postSchema.safeParse({
      title: "Valid Title",
      content: "This is long enough content",
      category: "Tech",
    });
    expect(result.success).toBe(true);
  });

  it("passes with values at minimum length", () => {
    const result = postSchema.safeParse({
      title: "Abc", // exactly 3 chars
      content: "1234567890", // exactly 10 chars
      category: "IT", // exactly 2 chars
    });
    expect(result.success).toBe(true);
  });
});

describe("postSchema — title validation", () => {
  it("fails when title is empty", () => {
    const result = postSchema.safeParse({
      title: "",
      content: "Valid content here",
      category: "Tech",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.title).toBeDefined();
    }
  });

  it("fails when title is too short", () => {
    const result = postSchema.safeParse({
      title: "Ab",
      content: "Valid content here",
      category: "Tech",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      const msg = result.error.flatten().fieldErrors.title?.[0];
      expect(msg).toMatch(/3/);
    }
  });
});

describe("postSchema — content validation", () => {
  it("fails when content is empty", () => {
    const result = postSchema.safeParse({
      title: "Valid Title",
      content: "",
      category: "Tech",
    });
    expect(result.success).toBe(false);
  });

  it("fails when content is too short", () => {
    const result = postSchema.safeParse({
      title: "Valid Title",
      content: "Too short",
      category: "Tech",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      const msg = result.error.flatten().fieldErrors.content?.[0];
      expect(msg).toMatch(/10/);
    }
  });
});

describe("postSchema — category validation", () => {
  it("fails when category is empty", () => {
    const result = postSchema.safeParse({
      title: "Valid Title",
      content: "Valid content here",
      category: "",
    });
    expect(result.success).toBe(false);
  });

  it("fails when category is 1 character", () => {
    const result = postSchema.safeParse({
      title: "Valid Title",
      content: "Valid content here",
      category: "T",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.category).toBeDefined();
    }
  });
});

describe("postSchema — missing fields", () => {
  it("fails when all fields are missing", () => {
    const result = postSchema.safeParse({});
    expect(result.success).toBe(false);
    if (!result.success) {
      const errors = result.error.flatten().fieldErrors;
      expect(errors.title).toBeDefined();
      expect(errors.content).toBeDefined();
      expect(errors.category).toBeDefined();
    }
  });
});