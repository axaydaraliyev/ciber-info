import React, { useState, useEffect, useRef } from "react";
import { Heart, MessageCircle, Clock2, Trash2 } from "lucide-react";

const PostCard = ({
  title,
  content,
  image,
  likes,
  comments,
  isOpen,
  onToggle,
  onClose,
  isLarge = false,
}) => {
  const [commentText, setCommentText] = useState("");
  const [commentList, setCommentList] = useState(comments);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const commentBoxRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event) => {
      if (
        commentBoxRef.current &&
        !commentBoxRef.current.contains(event.target)
      ) {
        onClose?.();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  const handleDeleteComment = (id) => {
    setCommentList((prev) => prev.filter((comment) => comment.id !== id));
  };

  const handleAddComment = async (event) => {
    event.preventDefault();
    if (!commentText.trim()) return;

    setIsSubmitting(true);
    const newComment = {
      id: Date.now(),
      user: "You",
      text: commentText.trim(),
      time: "Just now",
    };

    await new Promise((resolve) => setTimeout(resolve, 500));

    setCommentList((prev) => [newComment, ...prev]);
    setCommentText("");
    setIsSubmitting(false);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      if (!isSubmitting) {
        handleAddComment(event);
      }
    }
  };

  return (
    <article
      className={`rounded-xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md dark:border-slate-700 dark:bg-slate-900 ${
        isLarge ? "w-full p-6 text-xl" : "w-full p-5 text-base"
      }`}>
      <div className="flex flex-col md:flex-row gap-4">
        <div
          className={`${isLarge ? "h-40 w-40" : "h-28 w-28"} shrink-0 overflow-hidden rounded-lg bg-slate-200 dark:bg-slate-700`}>
          {image ? (
            <img
              src={image}
              alt={title}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full flex items-center justify-center text-slate-500">
              Rasim
            </div>
          )}
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            {title}
          </h3>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            {content}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <span className="inline-flex items-center gap-1">
          <Heart className="w-4 h-4 text-red-500 dark:text-red-400" />
          {likes}
        </span>
        <button
          type="button"
          onClick={onToggle}
          className="inline-flex items-center gap-1 text-sky-600 hover:text-sky-400 dark:text-sky-300 dark:hover:text-sky-200"
          aria-label="Toggle comments">
          <MessageCircle className="w-4 h-4" />
          {commentList.length}
        </button>
      </div>

      {isOpen && (
        <div
          ref={commentBoxRef}
          className="mt-4 border-t border-slate-200 pt-4 dark:border-slate-700">
          <div className="space-y-3 max-h-36 overflow-y-auto pr-2">
            {commentList.length === 0 ? (
              <p className="text-xs text-slate-400">Hozircha komment yo‘q.</p>
            ) : (
              commentList.map((comment) => (
                <div
                  key={comment.id}
                  className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2">
                    <div className="shrink-0 h-7 w-7 rounded-full bg-sky-500 text-white flex items-center justify-center font-bold text-xs">
                      {comment.user.slice(0, 1)}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                        {comment.user}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        {comment.text}
                      </p>
                      <span className="inline-flex items-center gap-1 text-[10px] text-slate-400 dark:text-slate-500">
                        <Clock2 className="w-3 h-3" />
                        {comment.time}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteComment(comment.id)}
                    className="text-slate-400 hover:text-red-500 dark:hover:text-red-300"
                    aria-label="Commentni o‘chirish">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          <form className="mt-4" onSubmit={handleAddComment}>
            <textarea
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 focus:border-blue-400 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              placeholder="Komment yozish"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={2}
            />
            <div className="mt-2 flex items-center justify-between">
              <span className="text-xs text-slate-500 dark:text-slate-400"></span>
              <button
                type="submit"
                disabled={!commentText.trim() || isSubmitting}
                className="rounded-md bg-blue-500 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50">
                {isSubmitting ? "Yuborilmoqda..." : "Yuborish"}
              </button>
            </div>
          </form>
        </div>
      )}
    </article>
  );
};

export default PostCard;
