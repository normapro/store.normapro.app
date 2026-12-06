import ConsentEmbed from "@/components/cookies/ConsentEmbed";
import { youtubeId } from "@/components/actualidad/actualidadUtils";

interface Props {
    uri?: string | null | undefined; 
    typeId?: number | null | undefined;
  }
  
  // Admite watch?v=, youtu.be/, embed/ y shorts/ (antes solo watch?v=).
  const getYoutubeEmbedUrl = (url: string) => {
    const videoId = youtubeId(url);
    return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
  };
  
  const MultimediaPlayer = ({ uri, typeId }: Props) => {
    if (!uri) return null;
  
    return (
      <div className="w-full mt-6">
        {typeId === 1 ? (
          <div className="relative w-full h-0 pb-[56.25%]">
            <ConsentEmbed provider="YouTube" className="absolute top-0 left-0 w-full h-full rounded-lg">
            <iframe
              className="absolute top-0 left-0 w-full h-full rounded-lg"
              src={getYoutubeEmbedUrl(uri)}
              title="Video de YouTube"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
            </ConsentEmbed>
          </div>
        ) : (
          <img
            src={uri}
            alt="Contenido multimedia"
            className="w-full h-auto object-cover rounded-lg"
          />
        )}
      </div>
    );
  };
  
  export default MultimediaPlayer;
  