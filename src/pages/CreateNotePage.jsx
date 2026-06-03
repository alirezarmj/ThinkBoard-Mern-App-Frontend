import { ArrowLeftIcon } from "lucide-react";
import { Link } from "react-router";
import useCreateNote from "../hooks/useCreateNote";

const CreateNotePage = () => {
  const { title, setTitle, content, setContent, isLoading, handleSubmit } = useCreateNote();

  return (
    <div data-theme="forest" className="min-h-screen bg-black">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Link to="/" className="btn btn-ghost mb-6">
            <ArrowLeftIcon className="size-5" />
            Back to Notes
          </Link>

          <div className="card bg-base-100">
            <div className="card-body">
              <h2 className="card-title text-2xl mb-4">Create New Note</h2>

              <form onSubmit={handleSubmit}>
                <div className="flex flex-col gap-2 mb-6">
                  <label className="label">
                    <span className="label-text">Title:</span>
                  </label>

                  <input type="text" placeholder="Note Title" className="input input-bordered" value={title} onChange={(e) => setTitle(e.target.value)} />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="label">
                    <span className="label-text">Content:</span>
                  </label>

                  <textarea placeholder="Write your note here..." className="textarea textarea-bordered h-32" value={content} onChange={(e) => setContent(e.target.value)} />
                </div>

                <div className="card-actions justify-end mt-6">
                  <button type="submit" className="btn btn-primary" disabled={isLoading}>
                    {isLoading ? "Creating..." : "Create Note"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateNotePage;
