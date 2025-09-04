// import React, { useEffect, useState } from "react";
// import { ResponsiveContainer, Treemap } from "recharts";

// export default function Dashboard() {
//   const [orderBook, setOrderBook] = useState({});
//   const [portfolio, setPortfolio] = useState({});
//   const [sector, setSector] = useState({});
//   const [news, setNews] = useState([]);
//   const [activeTab, setActiveTab] = useState("order_book");

//   useEffect(() => {
//     const ws = new WebSocket("ws://localhost:8005/ws/heatmap");

//     ws.onopen = () => console.log("Connected to heatmap WS");
//     ws.onmessage = (event) => {
//       const msg = JSON.parse(event.data);

//       switch (msg.type) {
//         case "order_book":
//           setOrderBook(msg.data);
//           break;
//         case "portfolio":
//           setPortfolio(msg.data);
//           break;
//         case "sector":
//           setSector(msg.data);
//           break;
//         case "news":
//           setNews(msg.data);
//           break;
//         default:
//           break;
//       }
//     };

//     return () => ws.close();
//   }, []);

//   const renderTreemap = (data, isPortfolio = false) => {
//     const formattedData = [];

//     Object.keys(data).forEach((index) => {
//       Object.keys(data[index]).forEach((symbol) => {
//         let value = 0;
//         let positive = true;

//         if (isPortfolio) {
//           value = data[index][symbol];
//           positive = value >= 0;
//           value = Math.abs(value);
//         } else {
//           value = data[index][symbol].reduce((acc, d) => acc + d.size, 0);
//         }

//         formattedData.push({
//           name: `${symbol} (${index})`,
//           size: value,
//           fill: isPortfolio ? (positive ? "#4caf50" : "#f44336") : "#82ca9d",
//         });
//       });
//     });

//     return (
//       <ResponsiveContainer width="100%" height={400}>
//         <Treemap
//           data={formattedData}
//           dataKey="size"
//           stroke="#fff"
//           fill="#8884d8"
//           content={(props) => (
//             <g>
//               <rect
//                 x={props.x}
//                 y={props.y}
//                 width={props.width}
//                 height={props.height}
//                 style={{ fill: props.fill, stroke: "#fff" }}
//               />
//               {props.width > 30 && props.height > 15 && (
//                 <text x={props.x + 4} y={props.y + 18} fontSize={12} fill="#fff">
//                   {props.name}
//                 </text>
//               )}
//             </g>
//           )}
//         />
//       </ResponsiveContainer>
//     );
//   };

//   const renderSector = () => {
//     const data = Object.keys(sector).map((s) => {
//       const val = sector[s];
//       return {
//         name: s,
//         size: Math.abs(val),
//         fill: val >= 0 ? "#4caf50" : "#f44336",
//       };
//     });

//     return (
//       <ResponsiveContainer width="100%" height={400}>
//         <Treemap
//           data={data}
//           dataKey="size"
//           stroke="#fff"
//           content={(props) => (
//             <g>
//               <rect
//                 x={props.x}
//                 y={props.y}
//                 width={props.width}
//                 height={props.height}
//                 style={{ fill: props.fill, stroke: "#fff" }}
//               />
//               {props.width > 30 && props.height > 15 && (
//                 <text x={props.x + 4} y={props.y + 18} fontSize={12} fill="#fff">
//                   {props.name}
//                 </text>
//               )}
//             </g>
//           )}
//         />
//       </ResponsiveContainer>
//     );
//   };

//   const renderNews = () => (
//     <div className="bg-white shadow rounded-xl p-4 w-full h-[400px] overflow-y-auto">
//       {news.map((n, i) => (
//         <div key={i} className="mb-2 border-b pb-1">
//           <strong>{n.symbol} ({n.index})</strong>: {n.title} [{n.time}]
//         </div>
//       ))}
//     </div>
//   );

//   return (
//     <div className="p-6">
//       <div className="flex space-x-4 mb-4">
//         {["order_book", "portfolio", "sector", "news"].map((tab) => (
//           <button
//             key={tab}
//             className={`px-4 py-2 rounded ${
//               activeTab === tab ? "bg-blue-500 text-white" : "bg-gray-200"
//             }`}
//             onClick={() => setActiveTab(tab)}
//           >
//             {tab.replace("_", " ").toUpperCase()}
//           </button>
//         ))}
//       </div>

//       <div className="bg-white shadow rounded-xl p-4">
//         {activeTab === "order_book" && renderTreemap(orderBook)}
//         {activeTab === "portfolio" && renderTreemap(portfolio, true)}
//         {activeTab === "sector" && renderSector()}
//         {activeTab === "news" && renderNews()}
//       </div>
//     </div>
//   );
// }






import React, { useEffect, useState } from "react";
import { ResponsiveContainer, Treemap, Tooltip } from "recharts";

export default function Dashboard() {
  const [orderBook, setOrderBook] = useState({});
  const [portfolio, setPortfolio] = useState({});
  const [sector, setSector] = useState({});
  const [news, setNews] = useState([]);
  const [activeTab, setActiveTab] = useState("order_book");

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8005/ws/heatmap");

    ws.onopen = () => console.log("Connected to heatmap WS");
    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);

      switch (msg.type) {
        case "order_book":
          setOrderBook(msg.data);
          break;
        case "portfolio":
          setPortfolio(msg.data);
          break;
        case "sector":
          setSector(msg.data);
          break;
        case "news":
          setNews(msg.data);
          break;
        default:
          break;
      }
    };

    return () => ws.close();
  }, []);

  const renderTreemap = (data, isPortfolio = false) => {
    const formattedData = Object.keys(data).map((index) => {
      return Object.keys(data[index]).map((symbol) => {
        const val = isPortfolio ? data[index][symbol] : data[index][symbol].reduce((acc, d) => acc + d.size, 0);
        const positive = !isPortfolio || val >= 0;
        return {
          name: `${symbol} (${index})`,
          size: Math.abs(val),
          fill: isPortfolio ? (positive ? "#4caf50" : "#f44336") : "#82ca9d",
          raw: val,
        };
      });
    }).flat();

    return (
      <ResponsiveContainer width="100%" height={400}>
        <Treemap
          data={formattedData}
          dataKey="size"
          stroke="#fff"
          content={(props) => (
            <g>
              <rect
                x={props.x}
                y={props.y}
                width={props.width}
                height={props.height}
                style={{ fill: props.fill, stroke: "#fff" }}
              />
              {props.width > 40 && props.height > 20 && (
                <text x={props.x + 4} y={props.y + 18} fontSize={12} fill="#fff">
                  {props.name}
                </text>
              )}
            </g>
          )}
        >
          <Tooltip
            content={({ payload }) => {
              if (!payload || !payload.length) return null;
              const data = payload[0].payload;
              return (
                <div style={{ background: "#333", color: "#fff", padding: 8, borderRadius: 4 }}>
                  <div><strong>{data.name}</strong></div>
                  <div>Value: {data.raw}</div>
                </div>
              );
            }}
          />
        </Treemap>
      </ResponsiveContainer>
    );
  };

  const renderSector = () => {
    const data = Object.keys(sector).map((s) => {
      const val = sector[s];
      return {
        name: s,
        size: Math.abs(val),
        fill: val >= 0 ? "#4caf50" : "#f44336",
        raw: val,
      };
    });

    return (
      <ResponsiveContainer width="100%" height={400}>
        <Treemap
          data={data}
          dataKey="size"
          stroke="#fff"
          content={(props) => (
            <g>
              <rect
                x={props.x}
                y={props.y}
                width={props.width}
                height={props.height}
                style={{ fill: props.fill, stroke: "#fff" }}
              />
              {props.width > 40 && props.height > 20 && (
                <text x={props.x + 4} y={props.y + 18} fontSize={12} fill="#fff">
                  {props.name}
                </text>
              )}
            </g>
          )}
        >
          <Tooltip
            content={({ payload }) => {
              if (!payload || !payload.length) return null;
              const data = payload[0].payload;
              return (
                <div style={{ background: "#333", color: "#fff", padding: 8, borderRadius: 4 }}>
                  <div><strong>{data.name}</strong></div>
                  <div>Performance: {data.raw}</div>
                </div>
              );
            }}
          />
        </Treemap>
      </ResponsiveContainer>
    );
  };

  const renderNews = () => (
    <div className="bg-white shadow rounded-xl p-4 w-full h-[400px] overflow-y-auto">
      {news.map((n, i) => (
        <div key={i} className="mb-2 border-b pb-1">
          <strong>{n.symbol} ({n.index})</strong>: {n.title} [{n.time}]
        </div>
      ))}
    </div>
  );

  return (
    <div className="p-6">
      <div className="flex space-x-4 mb-4">
        {["order_book", "portfolio", "sector", "news"].map((tab) => (
          <button
            key={tab}
            className={`px-4 py-2 rounded ${
              activeTab === tab ? "bg-blue-500 text-white" : "bg-gray-200"
            }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab.replace("_", " ").toUpperCase()}
          </button>
        ))}
      </div>

      <div className="bg-white shadow rounded-xl p-4">
        {activeTab === "order_book" && renderTreemap(orderBook)}
        {activeTab === "portfolio" && renderTreemap(portfolio, true)}
        {activeTab === "sector" && renderSector()}
        {activeTab === "news" && renderNews()}
      </div>
    </div>
  );
}
