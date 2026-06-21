import reducer, {
  setPosts,
  setLoading,
  fetchPosts,
} from "@/store/posts/postSlice";
import { Post } from "@/types/post";

const mockPost: Post = {
  id: "1",
  title: "Test Post",
  content: "Some content here",
  category: "Technology",
  createdAt: "2024-01-01T00:00:00.000Z",
};

const initialState = {
  posts: [],
  loading: false,
};

describe("postsSlice — reducers", () => {
  it("returns initial state", () => {
    expect(reducer(undefined, { type: "@@INIT" })).toEqual(initialState);
  });

  it("setPosts replaces the posts array", () => {
    const state = reducer(initialState, setPosts([mockPost]));
    expect(state.posts).toHaveLength(1);
    expect(state.posts[0].id).toBe("1");
  });

  it("setPosts with empty array clears posts", () => {
    const populated = { posts: [mockPost], loading: false };
    const state = reducer(populated, setPosts([]));
    expect(state.posts).toHaveLength(0);
  });

  it("setLoading sets loading to true", () => {
    const state = reducer(initialState, setLoading(true));
    expect(state.loading).toBe(true);
  });

  it("setLoading sets loading to false", () => {
    const state = reducer({ ...initialState, loading: true }, setLoading(false));
    expect(state.loading).toBe(false);
  });
});

describe("postsSlice — fetchPosts thunk", () => {
  it("sets loading true on pending", () => {
    const action = { type: fetchPosts.pending.type };
    const state = reducer(initialState, action);
    expect(state.loading).toBe(true);
  });

  it("sets posts and loading false on fulfilled", () => {
    const action = {
      type: fetchPosts.fulfilled.type,
      payload: [mockPost],
    };
    const state = reducer({ posts: [], loading: true }, action);
    expect(state.posts).toHaveLength(1);
    expect(state.loading).toBe(false);
  });

  it("sets loading false on rejected", () => {
    const action = { type: fetchPosts.rejected.type };
    const state = reducer({ posts: [], loading: true }, action);
    expect(state.loading).toBe(false);
    expect(state.posts).toHaveLength(0);
  });
});