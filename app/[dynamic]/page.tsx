import React from "react";

async function page({ params }: { params: Promise<{ dynamic: string }> }) {
  const { dynamic } = await params; // yahan await lagaya
  return <div>dynamic page: {dynamic}</div>;
}

export default page;
