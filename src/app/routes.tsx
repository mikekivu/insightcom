import { createBrowserRouter } from "react-router";
import LandingPage from "./components/LandingPage";
import SignIn from "./components/SignIn";
import SignUp from "./components/SignUp";
import AdminDashboard from "./components/AdminDashboard";
import InventoryScreen from "./components/InventoryScreen";
import PrinterPassport from "./components/PrinterPassport";
import EcommerceStore from "./components/EcommerceStore";
import ProductDetail from "./components/ProductDetail";
import Checkout from "./components/Checkout";
import MeterBillingModule from "./components/MeterBillingModule";
import AMCServiceModule from "./components/AMCServiceModule";
import TechnicianDashboard from "./components/TechnicianDashboard";
import TechnicianTickets from "./components/TechnicianTickets";
import CustomerLayout from "./components/CustomerLayout";
import CustomerPrinterDetail from "./components/CustomerPrinterDetail";
import MeterAnalytics from "./components/MeterAnalytics";
import InvoicePayment from "./components/InvoicePayment";
import RootLayout from "./components/RootLayout";
import NotFound from "./components/NotFound";
import UserManagement from "./components/UserManagement";
import ProfilePage from "./components/ProfilePage";
import SettingsPage from "./components/SettingsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LandingPage,
    ErrorBoundary: NotFound,
  },
  {
    path: "/signin",
    Component: SignIn,
    ErrorBoundary: NotFound,
  },
  {
    path: "/signup",
    Component: SignUp,
    ErrorBoundary: NotFound,
  },
  {
    path: "/dashboard",
    Component: RootLayout,
    ErrorBoundary: NotFound,
    children: [
      { index: true, Component: AdminDashboard },
      { path: "inventory", Component: InventoryScreen },
      { path: "printer/:serialNumber", Component: PrinterPassport },
      { path: "store", Component: EcommerceStore },
      { path: "product/:id", Component: ProductDetail },
      { path: "checkout", Component: Checkout },
      { path: "meter-billing", Component: MeterBillingModule },
      { path: "amc-service", Component: AMCServiceModule },
      { path: "analytics", Component: MeterAnalytics },
      { path: "invoice/:id", Component: InvoicePayment },
      { path: "users", Component: UserManagement },
      { path: "profile", Component: ProfilePage },
      { path: "settings", Component: SettingsPage },
    ],
  },
  {
    path: "/technician",
    Component: TechnicianDashboard,
    ErrorBoundary: NotFound,
    children: [
      { path: "tickets", Component: TechnicianTickets },
      { path: "profile", Component: ProfilePage },
      { path: "settings", Component: SettingsPage },
    ],
  },
  {
    path: "/customer-portal",
    Component: CustomerLayout,
    ErrorBoundary: NotFound,
    children: [
      { path: "profile", Component: ProfilePage },
      { path: "settings", Component: SettingsPage },
    ],
  },
  {
    path: "/customer/printer/:serialNumber",
    Component: CustomerPrinterDetail,
    ErrorBoundary: NotFound,
  },
  {
    path: "*",
    Component: NotFound,
  },
]);
