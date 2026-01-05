import React from "react";
import { Metadata } from "next";
import SignIn from "../app/authentication/signin/page";

export const metadata: Metadata = {
  title: "Panel BRNR",
};

export default function Home() {
  return (
    <>
      <SignIn />
    </>
  );
}
