import { toast } from "react-toastify";
import { deleteObject, ref } from "firebase/storage";
import { storage } from "../firebase";

const deleteFile = async (mediaUrl) => {
  if (!mediaUrl) return;

  try {
    // url deki karakter kodlarini normale cevirir %2F === /  yada %20 === " " gibi
    const normalUrl = decodeURIComponent(mediaUrl);

    // url den dosya yolunu cikart
    const startIndex = normalUrl.indexOf("/o/") + 3;
    const endIndex = normalUrl.indexOf("?");
    const path = normalUrl.slice(startIndex, endIndex);

    // silinecek dosyanin referansini al
    const fileRef = ref(storage, path);

    // medyayi sil
    await deleteObject(fileRef);
  } catch (error) {
    toast.error("Bir hata oluştu");
  }
};

export default deleteFile;
