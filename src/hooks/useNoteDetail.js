import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import toast from "react-hot-toast";
import api from "../lib/axios";

const useNoteDetail = () => {
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await api.get(`/notes/${id}`);
        setNote(res.data);
      } catch (error) {
        console.log("Error fetching note:", error);

        toast.error("Failed to fetch the note", {
          id: "fetch-note-error",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchNote();
  }, [id]);

  const handleDelete = async () => {
    const confirmDelete = window.confirm("Are you sure you want to delete this note?");

    if (!confirmDelete) return;

    try {
      await api.delete(`/notes/${id}`);

      toast.success("Note deleted successfully");
      navigate("/");
    } catch (error) {
      console.log("Error deleting note:", error);

      toast.error("Failed to delete note");
    }
  };

  const handleSave = async () => {
    if (!note?.title.trim() || !note?.content.trim()) {
      toast.error("Please add a title and content");
      return;
    }

    try {
      setSaving(true);

      await api.put(`/notes/${id}`, note);

      toast.success("Note updated successfully");
      navigate("/");
    } catch (error) {
      console.log("Error updating note:", error);

      if (error?.response?.status === 429) {
        toast.error("Too many requests. Please slow down.", {
          icon: "💀",
          duration: 4000,
        });
      } else {
        toast.error("Failed to update note");
      }
    } finally {
      setSaving(false);
    }
  };

  return {
    note,
    setNote,
    loading,
    saving,
    handleDelete,
    handleSave,
  };
};

export default useNoteDetail;
