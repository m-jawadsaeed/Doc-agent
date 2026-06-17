import { useParams } from "react-router-dom";

import { useDocument } from "../hooks/useDocument";

export default function DocumentDetailsPage() {
  const { id } = useParams();

  const { data, isLoading } = useDocument(id ?? "");

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!data) {
    return <div>Document not found</div>;
  }

  return (
    <div>
      <h1
        className="
        text-3xl
        mb-4
        "
      >
        {data.name}
      </h1>

      <p>Status: {data.status}</p>

      <div
        className="
        mt-4
        "
      >
        <h2>Summary</h2>

        <p>{data.summary ?? "No summary available"}</p>
      </div>
    </div>
  );
}
