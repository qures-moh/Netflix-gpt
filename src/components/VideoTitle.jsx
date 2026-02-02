const VideoTitle = ({ title, overview }) => {
  return (
    <div className="w-2/3 absolute top-3 left-0 z-10 text-white aspect-video 
      bg-gradient-to-r from-black/80 via-black/40 to-transparent 
      pt-[20%] px-12 h-full transition-all duration-700 ease-in-out">
      <h1 className="font-bold text-3xl mb-3 drop-shadow-lg">{title}</h1>
      <p className="w-4/12 mb-5 text-gray-200 drop-shadow-md">{overview}</p>
      <div>
        <button className="bg-white p-2 px-10 text-lg rounded-lg text-black mr-3 hover:bg-gray-200 transition">
          ▶️ Play
        </button>
        <button className="bg-gray-700 p-2 px-10 text-lg rounded-lg text-white hover:bg-gray-600 transition">
          Info
        </button>
      </div>
    </div>
  );
};

export default VideoTitle;
