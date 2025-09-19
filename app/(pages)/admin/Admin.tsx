"use client";
import React from "react";
import {
  Admin,
  Resource,
  List,
  Datagrid,
  TextField,
  DateField,
} from "react-admin";
import dynamic from "next/dynamic";

import dataProvider from "./dataProvider";
import authProvider from "./authProvider";
// const authProvider = dynamic(() => import("./authProvider"), { ssr: false });
const LoginPage = dynamic(() => import("./LoginPage"), { ssr: false });
// import authProvider from "./authProvider";
// import LoginPage from "./LoginPage";

const UserList: React.FC = () => (
  <List>
    <Datagrid>
      <TextField source="name" label="Name" />
      <TextField source="email" label="Email" />
      <TextField source="projectName" label="Project Name" />
      <TextField source="category" label="Category" />
      <TextField source="companySize" label="Company Size" />
      <TextField source="deadline" label="Deadline" />
      <TextField source="clientRole" label="Client Role" />
      <DateField source="createdAt" label="Created At" />
      <DateField source="updatedAt" label="Updated At" />
    </Datagrid>
  </List>
);

const FeatureList: React.FC = () => (
  <List>
    <Datagrid>
      <TextField source="title" label="Title" />
      <TextField source="description" label="Description" />
      <TextField source="type" label="Type" />
      <TextField source="image" label="Image" />
    </Datagrid>
  </List>
);

const BillingList: React.FC = () => (
  <List>
    <Datagrid>
      <TextField source="billingType" label="Billing Type" />
      <TextField source="userId" label="User ID" />
      <TextField source="projectId" label="Project ID" />
      <TextField source="companyLegalName" label="Company Legal Name" />
      <TextField source="firstName" label="First Name" />
      <TextField source="lastName" label="Last Name" />
      <TextField source="phoneNumber" label="Phone Number" />
      <TextField source="emailAddress" label="Email Address" />
    </Datagrid>
  </List>
);

const AdminPage: React.FC = () => (
  <Admin
    dataProvider={dataProvider}
    authProvider={authProvider}
    loginPage={LoginPage}
  >
    <Resource name="users" list={UserList} />
    <Resource name="features" list={FeatureList} />
    <Resource name="client-info" list={BillingList} />
  </Admin>
);

export default AdminPage;
