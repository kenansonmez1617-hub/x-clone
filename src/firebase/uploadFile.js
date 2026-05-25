import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "./index";
import { v4 } from "uuid";

// medya iceriklerini firebase storage servisine yukleyip medya url ine donduren bir fonksiyon yazalim
const uploadFile = async (file) => {
  // dosya yoksa durdur
  if (!file) return null;

  // dosya formati resim, video, ses degilse yuklemeye izin verme
  if (
    !file.type.startsWith("image") &&
    !file.type.startsWith("video") &&
    !file.type.startsWith("audio")
  ) {
    throw new Error("Medya tipi desteklenmiyor");
  }

  // dosya boyutu 20 mb uzerindeyse yuklemeye izin verme
  if (file.size > 20000000) {
    throw new Error("Medya boyutu sınırı aşıyor (20mb)");
  }

  // medyanin yuklenecegi konumun referansini al (klasor/dosya ismi)
  const mediaRef = ref(storage, `post-media/${v4()}${file.name}`);

  // media yi storage a yukle
  await uploadBytes(mediaRef, file);

  // yuklenen medyanin ulr sini dö ndur (return et)
  const url = await getDownloadURL(mediaRef);

  return url;
};

export default uploadFile;
