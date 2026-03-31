import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import PostCard from "../components/PostCard";

export default function Dashboard() {
  const [posts, setPosts] = useState([]);
  const [openPostId, setOpenPostId] = useState(null);

  // hozircha fake data (backend kelguncha)
  useEffect(() => {
    setPosts([
      {
        id: 1,
        title: "How hackers attack systems",
        content: "Cyber attacks are increasing day by day...",
        image: "https://via.placeholder.com/280x180?text=Cyber+Threat",
        likes: 12,
        comments: [
          { id: 1, user: "Alice", text: "Great write-up!", time: "2 min ago" },
          { id: 2, user: "Bob", text: "Very informative.", time: "5 min ago" },
        ],
      },
      {
        id: 2,
        title: "Top 5 security tips",
        content: "Use strong passwords and enable 2FA...",
        image: "https://via.placeholder.com/280x180?text=Security+Tips",
        likes: 30,
        comments: [
          {
            id: 1,
            user: "Charlie",
            text: "Thanks for this!",
            time: "3 min ago",
          },
        ],
      },
      {
        id: 3,
        title: "Zero-day vulnerabilities growing",
        content: "Stay updated with patches to avoid exploits...",
        likes: 23,
        comments: [],
      },
      {
        id: 4,
        title: "Multi-factor authentication guide",
        content: "Improve account safety with MFA step-by-step...",
        likes: 18,
        comments: [
          { id: 1, user: "Dana", text: "Really useful!", time: "1 min ago" },
        ],
      },
      {
        id: 5,
        title: "Securing remote work setups",
        content: "VPN, firewalls, and employee policies matter...",
        likes: 14,
        comments: [],
      },
      {
        id: 6,
        title: "Understanding phishing tactics",
        content: "Recognize fake emails and links fast...",
        likes: 40,
        comments: [
          { id: 1, user: "Eli", text: "Good warning!", time: "6 min ago" },
        ],
      },
      {
        id: 7,
        title: "IoT device security basics",
        content: "Change default passwords and update firmware...",
        likes: 27,
        comments: [
          { id: 1, user: "Fay", text: "This is important!", time: "4 min ago" },
        ],
      },
      {
        id: 8,
        title: "Network segmentation best practices",
        content: "Limit breach impact by isolating critical assets...",
        likes: 9,
        comments: [],
      },
      {
        id: 9,
        title: "Cybersecurity for small business",
        content: "Affordable measures now prevent bigger losses later...",
        likes: 31,
        comments: [
          { id: 1, user: "Gina", text: "Very applicable.", time: "9 min ago" },
        ],
      },
      {
        id: 10,
        title: "Incident response planning",
        content: "Be ready with a team, tools, and backups...",
        likes: 20,
        comments: [
          { id: 1, user: "Hank", text: "Great checklist!", time: "8 min ago" },
        ],
      },
    ]);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Navbar />

      <div className="p-6 max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold mb-6 text-slate-800 dark:text-blue-400 text-center">
          Latest Security News
        </h1>

        {posts.length > 0 && (
          <PostCard
            {...posts[0]}
            isLarge
            isOpen={openPostId === posts[0].id}
            onToggle={() =>
              setOpenPostId((prev) =>
                prev === posts[0].id ? null : posts[0].id,
              )
            }
            onClose={() => setOpenPostId(null)}
          />
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {posts.slice(1).map((post) => (
            <PostCard
              key={post.id}
              {...post}
              isOpen={openPostId === post.id}
              onToggle={() =>
                setOpenPostId((prev) => (prev === post.id ? null : post.id))
              }
              onClose={() => setOpenPostId(null)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
