// import React from "react";
// import { Provider } from "@/components/ui/provider"
// import App from "./App";

// ReactDOM.createRoot(document.getElementById("root")).render(
//   <React.StrictMode>
//     <Provider>
//       <App />
//     </Provider>
//   </React.StrictMode>
// );

import React from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "@/components/ui/provider"
import App from "./App";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider>

    <App />
    </Provider>
  </React.StrictMode>
);

// import React from "react";
// import { createRoot } from "react-dom/client";
// import { ChakraProvider } from "@chakra-ui/react";
// import App from "./App";

// const root = createRoot(document.getElementById("root"));

// root.render(
//   <React.StrictMode>
//     <ChakraProvider>
//       <App />
//     </ChakraProvider>
//   </React.StrictMode>
// );

// import React from "react";
// import { createRoot } from "react-dom/client";
// import { ChakraProvider } from "@chakra-ui/react";
// import App from "./App";

// createRoot(document.getElementById("root")).render(
//   <React.StrictMode>
//     <ChakraProvider>
//       <App />
//     </ChakraProvider>
//   </React.StrictMode>
// );
