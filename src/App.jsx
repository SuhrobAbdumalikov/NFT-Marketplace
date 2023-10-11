import {
  createBrowserRouter,
  Route,
  createRoutesFromElements,
  RouterProvider,
} from "react-router-dom";

//======>> pages
import RouteLayout from "./layouts/RouteLayout";
import Home from "./pages/Home/Home";
import MarketPlace from "./pages/MarketPlace/MarketPlace";
import Rankings from "./pages/Rankings/Rankings";
import CreateWallet from "./pages/CreateWallet/CreateWallet";
import CreateAccount from "./pages/CreateAccount/CreateAccount";
import Artist from "./pages/Artist/Artist";
import NFTPages from "./pages/NFT/NFTPages";
import NotFound from "./pages/404NotFound/NotFound";

function App() {
  const routes = createBrowserRouter(
    createRoutesFromElements(
      <Route element={<RouteLayout />}>
        <Route index element={<Home />} />
        <Route path="MarketPlace" element={<MarketPlace />} />
        <Route path="CreateWallet" element={<CreateWallet />} />
        <Route path="Rankings" element={<Rankings />} />
        <Route path="CreateAccount" element={<CreateAccount />} />
        <Route path="Artist" element={<Artist />} />
        <Route path="NFTPages" element={<NFTPages />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    )
  );

  return (
    <>
      <RouterProvider router={routes} />
    </>
  );
}

export default App;
