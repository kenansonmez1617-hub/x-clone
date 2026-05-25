const UserAvatar = ({ url, name }) => {
  if (!url) {
    return (
      <div className="size-8.75 md:size-11.25 rounded-full bg-zinc-700 flex items-center justify-center font-bold text-white uppercase">
        {name?.[0] || "?"}
      </div>
    );
  }

  return (
    <img
      src={`${url}?v=${name}`}
      alt={name || "user"}
      className="size-8.75 md:size-11.25 rounded-full"
    />
  );
};

export default UserAvatar;
