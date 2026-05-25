import { useEffect, useState } from "react";
import { db } from "../../firebase";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import Loader from "../loader";
import Post from "./post";

const PostList = () => {
  const [posts, setPosts] = useState(undefined);

  useEffect(() => {
    //koleksiyonun referansini al
    const collectionRef = collection(db, "tweets");

    //sorgu ayarlarini yap
    const q = query(collectionRef, orderBy("createdAt", "desc"));

    //tweets koleksiyonuna abone ol
    const unsub = onSnapshot(q, (snapshot) => {
      // state e gonderilmeden once gecici olarak tutacagimiz dizi
      const temp = [];

      //veri tabanindan gelen belgelerin verilerine eris
      snapshot.docs.forEach((doc) => {
        const data = doc.data();

        temp.push({
          id: doc.id,
          ...data,
          user: {
            id: data.user?.id || "",
            name: data.user?.name || "user",
            photo: data.user?.photo || "/default-avatar.png",
          },
        });
      });

      // posts state ini guncelle
      setPosts(temp);
    });

    // bilesen ekrandan ayrildiginda aboneligi durdur
    return () => unsub();
  }, []);

  if (posts === undefined) return <Loader designs="my-20" />;

  // hic tweet atilmadiysa
  if (posts.length === 0)
    return (
      <div className="my-40 grid place-items-center">
        <p className="text-zinc-400">Henüz hiç gönderi paylaşılmadı</p>
      </div>
    );

  return posts.map((post) => <Post key={post.id} post={post} />);
};

export default PostList;
