import Navbar from "../components/Navbar";
import RateLimitedUi from "../components/RateLimitedUi";
import NotesNotFound from "../components/NotesNotFound";
import NoteCard from "../components/NoteCard";

import useNotes from "../hooks/useNotes";

const HomePage = () => {
  const { notes, setNotes, isLoading, isRateLimited } = useNotes();

  return (
    <div className="min-h-screen">
      <Navbar />

      {isRateLimited && <RateLimitedUi />}

      <div className="max-w-7xl mx-auto p-4 mt-6">
        {isLoading && <div className="text-center text-primary py-10">Loading notes...</div>}

        {!isLoading && !isRateLimited && notes.length === 0 && <NotesNotFound />}

        {notes.length > 0 && !isRateLimited && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note) => (
              <NoteCard key={note._id} note={note} setNotes={setNotes} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
