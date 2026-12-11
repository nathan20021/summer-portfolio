import * as React from "react";
import Link from "next/link";
import { BlogMetaData } from "../../interfaces/index";
import Image from "next/image";

// useLayoutEffect warns during SSR; use useEffect on the server instead.
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

const DEFAULT_COVER_RATIO = 740 / 375;

type BlogCardProps = {
  metaData: BlogMetaData;
  index: number;
  setCurrentFilterId: React.Dispatch<React.SetStateAction<number>>;
  filterMetaData: (id: number) => void;
  currentFilterId: number;
};
const BlogCard = ({
  metaData,
  index,
  setCurrentFilterId,
  filterMetaData,
  currentFilterId,
}: BlogCardProps) => {
  const imageBoxRef = React.useRef<HTMLAnchorElement>(null);
  const [coverRatio, setCoverRatio] = React.useState(DEFAULT_COVER_RATIO);

  // On wide screens the text sets the card's height and the cover is shown
  // whole at that height, so the cover's width must follow its own aspect
  // ratio. Changing the width re-wraps the text, so repeat until it settles.
  useIsomorphicLayoutEffect(() => {
    const box = imageBoxRef.current;
    if (!box) return;
    const wide = window.matchMedia("(min-width: 640px)");
    const fit = () => {
      if (!wide.matches) {
        box.style.width = "";
        return;
      }
      for (let i = 0; i < 6; i++) {
        const target = Math.round(box.offsetHeight * coverRatio);
        if (Math.abs(target - box.offsetWidth) <= 1) break;
        box.style.width = `${target}px`;
      }
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [coverRatio, metaData]);

  return (
    <div
      id="blog-container-box"
      key={index}
      className="group my-5 w-[28%] sm:w-[90%] min-w-[300px] max-w-[351px] sm:max-w-none h-[40vh] min-h-[500px] sm:min-h-max sm:h-auto rounded-md bg-[#222222] overflow-hidden
                  flex flex-col sm:flex-row justify-start items-center ease-out duration-500 peer hover:bg-[#262626]"
    >
      <Link
        href={`/blogs/${metaData.file_name}`}
        id="image-container"
        ref={imageBoxRef}
        className="relative block w-full sm:w-[30%] sm:max-w-[45%] shrink-0 sm:self-stretch overflow-hidden"
      >
        <Image
          onLoad={(e) => {
            const img = e.currentTarget;
            if (img.naturalWidth && img.naturalHeight) {
              setCoverRatio(img.naturalWidth / img.naturalHeight);
            }
          }}
          onError={(e) => (e.currentTarget.src = "/gradient.png")}
          alt={`Cover Image ${index} : ${metaData.title} `}
          src={metaData.cover || "/gradient.png"}
          width={740}
          height={375}
          className="w-full h-auto sm:absolute sm:inset-0 sm:h-full object-contain"
        />
      </Link>
      <div
        id="text-container"
        className="my-0 sm:my-3 h-[55%] sm:h-full w-full px-4 flex flex-col justify-around gap-5"
      >
        <div className="w-full flex flex-col gap-2 sm:gap-0">
          <p className="pb-2 sm:pb-0 border-b-[1px] border-[#696969] sm:border-none text-xs text-white sm:text-[#c9c9c9]">
            {metaData.published_at} | {metaData.read_time} mins read
          </p>
          <h1
            className="font-bold text-lg text-[#4bd8ed] hover:text-[#51e8ff] mb-0 sm:mb-2 
            hover:underline-offset-2 hover:underline group-hover:underline-offset-2 group-hover:underline"
          >
            <Link href={`/blogs/${metaData.file_name}`}>{metaData.title}</Link>
          </h1>

          <p className="text-base sm:text-sm sm:text-[#c9c9c9] text-white">
            {metaData.description}
          </p>
        </div>
        <div
          id="tags-container"
          className=" z-50 w-full h-[18%] flex flex-start items-center
                   ease-out duration-500 gap-6 peer-hover:bg-[#262626]"
        >
          {metaData?.tags &&
            metaData?.tags.map((tag, index) => {
              return (
                <button
                  onClick={() => {
                    setCurrentFilterId(tag.id);
                    filterMetaData(tag.id);
                  }}
                  className="z-[1000] select-none py-1 px-3 rounded-xl text-xs
                         ease-out duration-300 bg-[#404040]"
                  key={index}
                  style={{
                    color: tag.id === currentFilterId ? "#4bd8ed" : "white",
                  }}
                >
                  {tag.name}
                </button>
              );
            })}
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
