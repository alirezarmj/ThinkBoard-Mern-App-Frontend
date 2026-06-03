import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import api from "../lib/axios";

const useNotes = () => {
  const [notes, setNotes] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isRateLimited, setIsRateLimited] = useState(false);

  const fetchNotes = async () => {
    try {
      setIsLoading(true);

      const response = await api.get("/notes");

      setNotes(response.data);
      setIsRateLimited(false);
    } catch (error) {
      console.log("Error fetching notes:", error);

      if (error?.response?.status === 429) {
        setIsRateLimited(true);
      } else {
        toast.error("Failed to fetch notes", {
          id: "fetch-notes-error",
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return {
    notes,
    setNotes,
    isLoading,
    isRateLimited,
    fetchNotes,
  };
};

export default useNotes;
