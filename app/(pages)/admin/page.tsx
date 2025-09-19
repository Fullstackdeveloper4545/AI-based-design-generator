import { NextPage } from "next";
import dynamic from "next/dynamic";
const AdminPage = dynamic(() => import("./Admin"), { ssr: false });

const Admin: NextPage = () => {
  return <AdminPage />;
};

export default Admin;
