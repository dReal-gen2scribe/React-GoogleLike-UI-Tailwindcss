const Search = () => {
  return (
    <div className=" flex-1 flex flex-col justify-center items-center bg-orange-100">
      <div className="text-6xl text-orange-500 mb-4">Boogle</div>

      <div className="bg-orange-200 border border-orange-300 p-2 w-80 rounded-full flex">
        <i className="fa-solid fa-magnifying-glass text-xl text-orange-400 ml-1"></i>
        <input className="flex-1 bg-orange-200 mx-4 border-0 outline-0" />
      </div>

      <div className="mt-4">
        <button className="cursor-pointer rounded-md bg-violet-200 text-violet-500 px-4 py-2 m-1">Image Search</button>
        <button className="cursor-pointer rounded-md bg-violet-200 text-violet-500 px-4 py-2 m-1">Video Search</button>
      </div>
    </div>
  );
};

export default Search;
