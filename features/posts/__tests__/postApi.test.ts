import {
  getPosts,
  getPostById,
  createPost,
  deletePost,
  updatePost,
  getComments,
  createComment,
} from "@/features/posts/postApi";
import { Post } from "@/types/post";

jest.mock("firebase/firestore", () => ({
  collection: jest.fn(),
  getDocs: jest.fn(),
  addDoc: jest.fn(),
  doc: jest.fn(),
  getDoc: jest.fn(),
  deleteDoc: jest.fn(),
  updateDoc: jest.fn(),
}));

jest.mock("@/services/firebase", () => ({ db: {} }));

import {
  getDocs,
  addDoc,
  getDoc,
  deleteDoc,
  updateDoc,
} from "firebase/firestore";

const mockGetDocs = getDocs as jest.Mock;
const mockAddDoc = addDoc as jest.Mock;
const mockGetDoc = getDoc as jest.Mock;
const mockDeleteDoc = deleteDoc as jest.Mock;
const mockUpdateDoc = updateDoc as jest.Mock;

function makeSnapshot(docs: { id: string; data: object }[]) {
  return {
    docs: docs.map((d) => ({
      id: d.id,
      data: () => d.data,
    })),
  };
}

beforeEach(() => jest.clearAllMocks());

describe("getPosts", () => {
  it("returns mapped posts from Firestore", async () => {
    mockGetDocs.mockResolvedValue(
      makeSnapshot([
        {
          id: "1",
          data: {
            title: "Post A",
            content: "...",
            category: "Tech",
            createdAt: "2024-01-01",
          },
        },
        {
          id: "2",
          data: {
            title: "Post B",
            content: "...",
            category: "Design",
            createdAt: "2024-01-02",
          },
        },
      ]),
    );

    const posts: Post[] = await getPosts();
    expect(posts).toHaveLength(2);
    expect(posts[0].id).toBe("1");
    expect(posts[0].title).toBe("Post A");
    expect(posts[1].id).toBe("2");
  });

  it("returns empty array when collection is empty", async () => {
    mockGetDocs.mockResolvedValue(makeSnapshot([]));
    const posts = await getPosts();
    expect(posts).toEqual([]);
  });
});

describe("getPostById", () => {
  it("returns a single post by id", async () => {
    mockGetDoc.mockResolvedValue({
      id: "42",
      data: () => ({
        title: "Hello",
        content: "World",
        category: "Tech",
        createdAt: "2024-01-01",
      }),
    });

    const post = await getPostById("42");
    expect(post.id).toBe("42");
    expect(post.title).toBe("Hello");
  });
});

describe("createPost", () => {
  it("calls addDoc with correct data including createdAt", async () => {
    mockAddDoc.mockResolvedValue({ id: "new-id" });

    await createPost({
      title: "New",
      content: "New content",
      category: "Tech",
    });

    expect(mockAddDoc).toHaveBeenCalledTimes(1);
    const [, payload] = mockAddDoc.mock.calls[0];
    expect(payload.title).toBe("New");
    expect(payload.content).toBe("New content");
    expect(payload.category).toBe("Tech");
    expect(typeof payload.createdAt).toBe("string");
  });
});

describe("deletePost", () => {
  it("calls deleteDoc once", async () => {
    mockDeleteDoc.mockResolvedValue(undefined);
    await deletePost("abc");
    expect(mockDeleteDoc).toHaveBeenCalledTimes(1);
  });
});

describe("updatePost", () => {
  it("calls updateDoc with the provided data", async () => {
    mockUpdateDoc.mockResolvedValue(undefined);

    await updatePost("abc", {
      title: "Updated",
      content: "Updated content here",
      category: "Design",
    });

    expect(mockUpdateDoc).toHaveBeenCalledTimes(1);
    const [, payload] = mockUpdateDoc.mock.calls[0];
    expect(payload.title).toBe("Updated");
  });
});

describe("getComments", () => {
  it("returns comments for a post", async () => {
    mockGetDocs.mockResolvedValue(
      makeSnapshot([
        {
          id: "c1",
          data: {
            author: "Alice",
            text: "Great post!",
            createdAt: "2024-01-01",
          },
        },
        {
          id: "c2",
          data: { author: "Bob", text: "Thanks!", createdAt: "2024-01-02" },
        },
      ]),
    );

    const comments = await getComments("post-1");
    expect(comments).toHaveLength(2);
    expect(comments[0].id).toBe("c1");
    expect(comments[0].author).toBe("Alice");
  });

  it("returns empty array when no comments", async () => {
    mockGetDocs.mockResolvedValue(makeSnapshot([]));
    const comments = await getComments("post-1");
    expect(comments).toEqual([]);
  });
});

describe("createComment", () => {
  it("calls addDoc with author, text and createdAt", async () => {
    mockAddDoc.mockResolvedValue({ id: "new-comment" });

    await createComment("post-1", "Alice", "Nice post");

    expect(mockAddDoc).toHaveBeenCalledTimes(1);
    const [, payload] = mockAddDoc.mock.calls[0];
    expect(payload.author).toBe("Alice");
    expect(payload.text).toBe("Nice post");
    expect(typeof payload.createdAt).toBe("string");
  });
});
