import React, { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);

  const perPage = 6;

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    const result = await res.json();
    setData(result);
  };

  const list = data.slice(0, 12);

  // pagination
  const start = (page - 1) * perPage;
  const end = start + perPage;
  const showData = list.slice(start, end);

  return (
    <div className="bg-gray-200 min-h-screen p-8">

      <h2 className="text-center text-xl font-bold mb-6">
        Cards
      </h2>

      {/* cards */}
      <div className="grid grid-cols-3 gap-6 justify-items-center">
        {showData.map((item) => (
          <div
            key={item.id}
            onClick={() => setSelected(item)}
            className="w-[280px] bg-gray-100 p-4 rounded-xl shadow cursor-pointer relative"
          >

            <span className="absolute top-2 right-3 text-red-400 text-lg">
              ✕
            </span>

            <h3 className="text-sm font-semibold mb-2">
              {item.title}
            </h3>

            <p className="text-xs text-gray-600 mb-2">
              {item.body.slice(0, 50)}...
            </p>

            <img
              src={`https://picsum.photos/300/200?random=${item.id}`}
              className="w-full h-[130px] object-cover rounded"
            />
          </div>
        ))}
      </div>


      <div className="flex justify-center gap-3 mt-8">

        <button
          onClick={() => setPage(1)}
          className={`w-8 h-8 rounded ${
            page === 1 ? "bg-gray-500 text-white" : "bg-gray-300"
          }`}
        >
          1
        </button>

        <button
          onClick={() => setPage(2)}
          className={`w-8 h-8 rounded ${
            page === 2 ? "bg-gray-500 text-white" : "bg-gray-300"
          }`}
        >
          2
        </button>

        <button
          disabled
          className="w-8 h-8 rounded bg-gray-200 text-gray-400"
        >
          3
        </button>

      </div>

      {/* modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
          
          <div className="bg-white p-5 rounded-lg w-[400px] relative">

            <button
              onClick={() => setSelected(null)}
              className="absolute top-2 right-3 text-red-500"
            >
              X
            </button>

            <h3 className="font-bold mb-2">
              {selected.title}
            </h3>

            <p className="text-sm text-gray-600 mb-3">
              {selected.body}
            </p>

            <img
              src={`https://picsum.photos/400/250?random=${selected.id}`}
              className="w-full rounded"
            />
          </div>
        </div>
      )}

    </div>
  );
}

export default App;