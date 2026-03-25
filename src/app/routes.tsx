import { createBrowserRouter } from "react-router";
import LandingPage from "./components/LandingPage";
import BrowseMentorsPage from "./components/BrowseMentorsPage";
import HowItWorksPage from "./components/HowItWorksPage";
import ForMentorsPage from "./components/ForMentorsPage";
import SearchResultsPage from "./components/SearchResultsPage";
import GigDetailPage from "./components/GigDetailPage";
import RoleSelectionPage from "./components/RoleSelectionPage";
import SellerOnboardingPage from "./components/SellerOnboardingPage";
import SellerDashboard from "./components/SellerDashboard";
import ManageOrders from "./components/ManageOrders";
import SellerProfile from "./components/SellerProfile";
import ManageGigs from "./components/ManageGigs";
import PublicSellerProfile from "./components/PublicSellerProfile";
import SellerInbox from "./components/SellerInbox";
import BuyerInbox from "./components/BuyerInbox";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LandingPage,
  },
  {
    path: "/browse-mentors",
    Component: BrowseMentorsPage,
  },
  {
    path: "/how-it-works",
    Component: HowItWorksPage,
  },
  {
    path: "/for-mentors",
    Component: ForMentorsPage,
  },
  {
    path: "/search",
    Component: SearchResultsPage,
  },
  {
    path: "/gig/:id",
    Component: GigDetailPage,
  },
  {
    path: "/gig-detail",
    Component: GigDetailPage,
  },
  {
    path: "/seller/:username",
    Component: PublicSellerProfile,
  },
  {
    path: "/role-selection",
    Component: RoleSelectionPage,
  },
  {
    path: "/seller-onboarding",
    Component: SellerOnboardingPage,
  },
  {
    path: "/seller-dashboard",
    Component: SellerDashboard,
  },
  {
    path: "/seller-dashboard/orders",
    Component: ManageOrders,
  },
  {
    path: "/seller-dashboard/profile",
    Component: SellerProfile,
  },
  {
    path: "/seller-dashboard/gigs",
    Component: ManageGigs,
  },
  {
    path: "/seller-dashboard/earnings",
    Component: SellerDashboard, // Placeholder - will be created later
  },
  {
    path: "/seller-dashboard/growth",
    Component: SellerDashboard, // Placeholder - will be created later
  },
  {
    path: "/seller-dashboard/analytics",
    Component: SellerDashboard, // Placeholder - will be created later
  },
  {
    path: "/seller-dashboard/inbox",
    Component: SellerInbox,
  },
  {
    path: "/inbox",
    Component: BuyerInbox,
  },
]);