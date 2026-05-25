import { MdEdit } from "react-icons/md";
import { getUserName } from "../../utils/helpers";
import dayjs from "dayjs";
import "dayjs/locale/tr";
import relativeTime from "dayjs/plugin/relativeTime";

dayjs.extend(relativeTime);

const UserInfo = ({ post }) => {
  // tarihi nanosaniye tanimladiklari icin date formatina cevirelim
  let date = post.createdAt?.toDate();

  //olusturulan tarih uzerinden ne kadar gecti hesabi
  date = dayjs(date).locale("tr").fromNow(true);
  return (
    <div className="flex items-center gap-2 whitespace-nowrap text-zinc-400">
      <p className="text-white font-semibold">{post.user.name}</p>
      <p className="text-sm">{getUserName(post.user.name)}</p>
      <p className="text-xs">{date}</p>

      {post.updatedAt && (
        <div>
          <MdEdit className="md:hidden" />
          <span className="max-md:hidden text-xs">* düzenlendi</span>
        </div>
      )}
    </div>
  );
};

export default UserInfo;
