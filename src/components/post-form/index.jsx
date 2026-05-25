import { toast } from "react-toastify";
import UserAvatar from "../../components/shared/user-avatar";
import FormActions from "./form-actions";
import TextArea from "./text.area";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase";
import uploadFile from "../../firebase/uploadFile";
import { useState } from "react";
import Preview from "./preview";

const PostForm = ({ user }) => {
  //ön izleme için state tutalım
  const [previewUrl, setPreviewUrl] = useState(null);
  // dosya tipinin ne oldugunun state tutalim
  const [mediaType, setMediaType] = useState(null);
  // resim yuklenirken uzun zamanda yuklendigi icin isloading state tut
  const [isLoading, setIsLoading] = useState(false);

  // form gonderilince calisan fonksiyonumuz
  const handleSubmit = async (e) => {
    e.preventDefault();

    // inputlardaki verileri alalim
    const text = e.target.content.value.trim();
    const file = e.target.media.files[0];

    // girdi yoksa bildirim gonder
    if (!text && !file) return toast.warning("Lütfen içeriği giriniz");

    // veri tabanina yeni tweet i kaydet
    try {
      setIsLoading(true);
      // medyayi storage a yukle
      const mediaURL = await uploadFile(file);

      // kolleksiyonun referasini al
      const collectionRef = collection(db, "tweets");

      // belgeyi kolleksiyona kaydet
      await addDoc(collectionRef, {
        user: {
          id: user.uid,
          name: user.displayName || "user",
          photo: user.photoURL || "/default.png",
          photoUpdatedAt: Date.now(),
        },
        content: {
          text,
          media: mediaURL,
          mediaType: mediaType,
        },
        likes: [],
        createdAt: serverTimestamp(),
      });

      // bildirim gonder ve sifirla
      toast.success("Gönderi paylaşıldı");
      e.target.reset();
      handleCancelPreview();
    } catch (error) {
      toast.error("Hata! " + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // secili medya degisince calisan fonksiyon
  const handleMediaChange = (e) => {
    // inputtan secilen medyaya eris
    const file = e.target.files?.[0];

    if (file) {
      // secilen medyayi kullaniciya gostemek icin url ini olustur
      setPreviewUrl(URL.createObjectURL(file));
      // önizleme için seçilen dosyanın tipini belirle
      setMediaType(
        file.type.startsWith("image")
          ? "image"
          : file.type.startsWith("video")
            ? "video"
            : file.type.startsWith("audio")
              ? "audio"
              : "not-supported",
      );
    }
  };

  // onizlemeyi iptal eden fonksiyon
  const handleCancelPreview = () => {
    setPreviewUrl(null);
    setMediaType(null);
  };

  return (
    <div className="border-b border-gray p-4 flex gap-5">
      <UserAvatar url={user?.photoURL} name={user?.displayName} />
      <form onSubmit={handleSubmit} className="w-full pt-1">
        <TextArea />

        <Preview
          isLoading={isLoading}
          previewUrl={previewUrl}
          mediaType={mediaType}
          cancel={handleCancelPreview}
        />

        <FormActions
          handleMediaChange={handleMediaChange}
          isLoading={isLoading}
          isDisabled={mediaType === "not-supported"}
        />
      </form>
    </div>
  );
};

export default PostForm;
