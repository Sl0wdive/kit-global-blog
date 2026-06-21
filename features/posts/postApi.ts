import {
  collection,
  getDocs,
  addDoc,
  doc,
  getDoc,
  deleteDoc,
  updateDoc,
} from "firebase/firestore";

import { Comment } from "@/types/comment";
import { db } from "@/services/firebase";
import { Post } from "@/types/post";
import { PostFormData } from "@/schemas/postSchema";

export async function getPosts(): Promise<Post[]> {
  const snapshot = await getDocs(collection(db, "posts"));

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Post[];
}

export async function createPost(data: {
  title: string;
  content: string;
  category: string;
}) {
  return addDoc(collection(db, "posts"), {
    ...data,
    createdAt: new Date().toISOString(),
  });
}

export async function getPostById(
  id: string
): Promise<Post> {
  const docRef = doc(db, "posts", id);
  const snapshot = await getDoc(docRef);

  return {
    id: snapshot.id,
    ...(snapshot.data() as Omit<Post, "id">),
  };
}

export async function getComments(
  postId: string
): Promise<Comment[]> {
  const snapshot = await getDocs(
    collection(db, "posts", postId, "comments")
  );

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...(doc.data() as Omit<Comment, "id">),
  }));
}

export async function createComment(
  postId: string,
  author: string,
  text: string,
) { 
  const commentsRef = collection(db, "posts", postId, "comments");

  return addDoc(commentsRef, {
    author,
    text,
    createdAt: new Date().toISOString(),
  });
}

export async function deletePost(id: string) {
  await deleteDoc(doc(db, "posts", id));
}

export async function updatePost(id: string, data: PostFormData) {
  await updateDoc(doc(db, "posts", id), data);
}
