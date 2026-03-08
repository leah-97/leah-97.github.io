import React, { useEffect, useState } from "react";
import { db } from "./firebase";
import {
  collection,
  onSnapshot,
  query,
  orderBy,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { Button } from "react-bootstrap";

const List = () => {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setPosts(data);
    });
    return () => unsubscribe();
  }, []);

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "posts", id));
  };

  return (
    <div className="listWrap">
      {posts.map((post) => {
        console.log(post);
        return (
          <div className="list">
            <div className="list-contents">
              <h3>{post.title}</h3>
              <p className="list-text">{post.content}</p>
              <Button
                variant="primary"
                type="submit"
                onClick={() => handleDelete(post.id)}
              >
                삭제
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default List;
