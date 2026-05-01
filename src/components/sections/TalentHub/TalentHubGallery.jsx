import { useState, useEffect, useRef } from "react";
import { Play, Eye, Heart, Image, X } from "lucide-react";

const API = import.meta.env.VITE_API_URL || "http://127.0.0.1:5000";

export default function TalentHubGallery({ activeCategory, activeType, searchQuery }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [lightbox, setLightbox] = useState(null);
  const [hoveredVideo, setHoveredVideo] = useState(null);
  const [videoError, setVideoError] = useState(false);
  const videoRefs = useRef({});

  useEffect(() => {
    setPage(1);
    fetchItems(1);
  }, [activeCategory, activeType, searchQuery]);

  const fetchItems = async (p) => {
    setLoading(true);
    try {
      let url = `${API}/submissions?page=${p}&per_page=12`;
      if (activeCategory && activeCategory !== "All")
        url += `&category=${encodeURIComponent(activeCategory)}`;
      if (activeType && activeType !== "all")
        url += `&media_type=${activeType}`;

      const res = await fetch(url);
      const data = await res.json();
      if (p === 1) setItems(data.data || []);
      else setItems(prev => [...prev, ...(data.data || [])]);
      setTotalPages(data.pages || 1);
    } catch (e) {
      console.error("Fetch error:", e);
    }
    setLoading(false);
  };

  const handleLike = async (id, e) => {
    e.stopPropagation();
    try {
      await fetch(`${API}/submissions/${id}/like`, { method: "POST" });
      setItems(prev =>
        prev.map(i =>
          i.id === id ? { ...i, likes: i.likes + 1 } : i
        )
      );
    } catch (err) {
      console.error("Like error:", err);
    }
  };

  const handleView = async (id) => {
    try {
      await fetch(`${API}/submissions/${id}/view`, { method: "POST" });
    } catch (err) {
      console.error("View error:", err);
    }
  };

  const loadMore = () => {
    const next = page + 1;
    setPage(next);
    fetchItems(next);
  };

  const handleMouseEnter = (item) => {
    if (item.media_type === "video" || item.media_type === "local_video") {
      setHoveredVideo(item.id);
      const videoEl = videoRefs.current[item.id];
      if (videoEl) {
        videoEl.muted = true;
        videoEl.play().catch(err => console.log("Autoplay prevented:", err));
      }
    }
  };

  const handleMouseLeave = (item) => {
    if (item.media_type === "video" || item.media_type === "local_video") {
      setHoveredVideo(null);
      const videoEl = videoRefs.current[item.id];
      if (videoEl) {
        videoEl.pause();
        videoEl.currentTime = 0;
      }
    }
  };

  // Extract YouTube video ID from various URL formats
  const getYouTubeVideoId = (url) => {
    if (!url) return null;
    // If already just a video ID (11 characters)
    if (url.length === 11 && /^[a-zA-Z0-9_-]+$/.test(url)) {
      return url;
    }
    try {
      // Handle different YouTube URL formats
      if (url.includes("youtube.com/watch?v=")) {
        return url.split("v=")[1].split("&")[0];
      }
      if (url.includes("youtu.be/")) {
        return url.split("youtu.be/")[1].split("?")[0];
      }
      if (url.includes("youtube.com/embed/")) {
        return url.split("embed/")[1].split("?")[0];
      }
      if (url.includes("youtube.com/shorts/")) {
        return url.split("shorts/")[1].split("?")[0];
      }
    } catch (e) {
      console.error("Error parsing YouTube URL:", e);
    }
    return null;
  };

  const getYouTubeEmbedUrl = (url) => {
    if (!url) return null;
    const videoId = getYouTubeVideoId(url);
    if (!videoId) return null;
    return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=1&rel=0&modestbranding=1`;
  };

  if (loading && items.length === 0) {
    return (
      <div className="py-20 text-center">
        <div className="inline-block border-[#08395D] border-4 border-t-transparent rounded-full w-12 h-12 animate-spin"></div>
        <p className="mt-4 text-text-muted">Loading student work...</p>
      </div>
    );
  }

  return (
    <section className="bg-background-light py-16 min-h-[600px]">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {items.length === 0 && !loading && (
          <div className="py-20 text-text-muted text-center">
            <Image className="opacity-50 mx-auto mb-4" size={48} />
            <p>No items found.</p>
          </div>
        )}

        <div className="gap-8 grid md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const isYouTube = item.media_type === "youtube";
            const isLocalVideo = item.media_type === "video" || item.media_type === "local_video";
            const isPlaying = hoveredVideo === item.id;
            const videoUrl = item.media_url;

            return (
              <div
                key={item.id}
                className="group cursor-pointer"
                onClick={() => {
                  setLightbox(item);
                  handleView(item.id);
                }}
                onMouseEnter={() => handleMouseEnter(item)}
                onMouseLeave={() => handleMouseLeave(item)}
              >
                <div className="relative bg-gray-900 shadow-md group-hover:shadow-xl mb-4 rounded-xl aspect-video overflow-hidden transition-all group-hover:-translate-y-1 duration-300 transform">
                  {isYouTube ? (
                    <>
                      <img
                        src={
                          videoUrl
                            ? `https://img.youtube.com/vi/${getYouTubeVideoId(videoUrl)}/hqdefault.jpg`
                            : item.thumbnail_url || "https://placehold.co/600x400/08395D/CEDC36?text=No+Thumbnail"
                        }
                        alt={item.title}
                        className={`w-full h-full object-cover transition duration-500 ${
                          isPlaying ? "opacity-0" : "opacity-80 group-hover:opacity-100"
                        }`}
                        onError={(e) => {
                          e.target.src = "https://placehold.co/600x400/08395D/CEDC36?text=Prism+Media";
                        }}
                      />
                      {isPlaying && videoUrl && (
                        <iframe
                          key={`hover-${item.id}`}
                          src={getYouTubeEmbedUrl(videoUrl)}
                          className="absolute inset-0 w-full h-full"
                          allow="autoplay; encrypted-media"
                          allowFullScreen
                          title={item.title}
                          sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
                        />
                      )}
                    </>
                  ) : isLocalVideo ? (
                    <video
                      ref={(el) => {
                        videoRefs.current[item.id] = el;
                      }}
                      src={videoUrl}
                      className="w-full h-full object-cover"
                      loop
                      muted
                      playsInline
                      poster={item.thumbnail_url}
                    />
                  ) : (
                    <img
                      src={item.thumbnail_url || item.image_url}
                      alt={item.title}
                      className="opacity-80 group-hover:opacity-100 w-full h-full object-cover transition duration-500"
                      onError={(e) => {
                        e.target.src = "https://placehold.co/600x400/08395D/CEDC36?text=Prism+Media";
                      }}
                    />
                  )}

                  {!isPlaying && (
                    <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
                      <div className="flex justify-center items-center bg-background-light/20 group-hover:bg-yellow-500 backdrop-blur-sm rounded-full w-14 h-14 group-hover:scale-110 transition duration-300">
                        {isYouTube || isLocalVideo ? (
                          <Play className="fill-current ml-1 text-white" size={24} />
                        ) : (
                          <Image className="text-white" size={24} />
                        )}
                      </div>
                    </div>
                  )}

                  <div className="top-2 right-2 absolute bg-black/50 px-2 py-1 rounded-full text-white text-xs">
                    {item.category}
                  </div>
                </div>

                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="mb-1 font-bold text-text-primary group-hover:text-yellow-600 text-base line-clamp-2 leading-tight transition">
                      {item.title}
                    </h3>
                    {item.student_name && (
                      <p className="text-text-muted text-sm">
                        by <span className="font-medium text-text-primary">{item.student_name}</span>
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-3 mt-1 ml-4 text-text-muted text-xs">
                    <span className="flex items-center gap-1">
                      <Eye size={13} />
                      {item.views || 0}
                    </span>
                    <button
                      onClick={(e) => handleLike(item.id, e)}
                      className="flex items-center gap-1 hover:text-red-500 transition"
                    >
                      <Heart size={13} />
                      {item.likes || 0}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {page < totalPages && (
          <div className="mt-16 text-center">
            <button
              onClick={loadMore}
              disabled={loading}
              className="bg-[#08395D] hover:bg-[#665D1E] disabled:opacity-50 px-8 py-3 rounded-full font-semibold text-white hover:text-[#08395D] transition disabled:cursor-not-allowed"
            >
              {loading ? "Loading..." : "Load More"}
            </button>
          </div>
        )}
      </div>

      {lightbox && (
        <div
          className="z-[9999] fixed inset-0 flex justify-center items-center bg-black/95 p-4"
          onClick={() => {
            setLightbox(null);
            setVideoError(false);
          }}
        >
          <div className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => {
                setLightbox(null);
                setVideoError(false);
              }}
              className="top-4 right-4 z-10 absolute bg-black/50 hover:bg-black/70 p-2 rounded-full text-white transition"
            >
              <X size={24} />
            </button>
            <div className="bg-black rounded-xl overflow-hidden">
              {lightbox.media_type === "youtube" ? (
                <div className="relative bg-black aspect-video">
                  {!videoError ? (
                    <iframe
                      key={`lightbox-${lightbox.id}`}
                      src={getYouTubeEmbedUrl(lightbox.media_url)}
                      className="absolute inset-0 w-full h-full"
                      allow="autoplay; encrypted-media; fullscreen"
                      allowFullScreen
                      title={lightbox.title}
                      onLoad={() => console.log("YouTube iframe loaded")}
                      onError={() => {
                        console.error("YouTube iframe failed to load");
                        setVideoError(true);
                      }}
                      sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col justify-center items-center p-8 text-white">
                      <Play className="opacity-50 mb-4" size={64} />
                      <p className="mb-2 text-lg">Video failed to load</p>
                      <p className="text-text-muted text-sm text-center">
                        The YouTube video may be unavailable or restricted.
                      </p>
                      <a
                        href={lightbox.media_url || "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-yellow-500 hover:bg-yellow-400 mt-4 px-4 py-2 rounded-full text-black transition"
                      >
                        Watch on YouTube
                      </a>
                    </div>
                  )}
                </div>
              ) : lightbox.media_type === "video" || lightbox.media_type === "local_video" ? (
                <video
                  src={lightbox.media_url}
                  className="w-full aspect-video"
                  controls
                  autoPlay
                  poster={lightbox.thumbnail_url}
                  onError={() => {
                    console.error("Video failed to load");
                    setVideoError(true);
                  }}
                />
              ) : (
                <img
                  src={lightbox.image_url || lightbox.thumbnail_url}
                  alt={lightbox.title}
                  className="w-full max-h-[80vh] object-contain"
                />
              )}
            </div>
            {videoError && (
              <div className="bg-red-900/50 mt-4 p-4 border border-red-500 rounded-lg text-red-200 text-center">
                Failed to load video. Please try again or contact support.
              </div>
            )}
            <div className="mt-4 text-center">
              <h3 className="mb-2 font-bold text-white text-xl">{lightbox.title}</h3>
              {lightbox.student_name && <p className="text-text-muted">by {lightbox.student_name}</p>}
              {lightbox.description && (
                <p className="mx-auto mt-2 max-w-2xl text-gray-300 text-sm">{lightbox.description}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
} 