import PageHeader from "@/components/layout/page-header";

const page = () => {
  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Welcome to your CMS dashboard"
        breadcrumbs={[{ label: "Dashboard" }]}
      />
     
    </>
  );
};

export default page;
