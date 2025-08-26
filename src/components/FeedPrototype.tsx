import { useState } from "react";
import svgPaths from "../imports/svg-ivzufykznh";
import imgFrame1412769093 from "figma:asset/3fa3c6ecbfbee340d8490ae1b62de6c91cd8946b.png";
import imgFrame1412769023 from "figma:asset/8599c466ce76312d4877534ba1018299309643e5.png";
import imgFrame1412769024 from "figma:asset/8f6fb091be91df817b176ba69acdc58db8736d8f.png";
import imgFrame1412769025 from "figma:asset/ad3d16c940bb89c4bdd7311f6febf08129a46e12.png";
import imgFrame1412769026 from "figma:asset/13224ffe2a4f34391c9cfbadb96928a92af0d49e.png";
import imgFrame1412769027 from "figma:asset/21100e49ec285e057542b69e459dc89b258d2296.png";
import imgFrame1412768358 from "figma:asset/b32c908b04ff4909b6b2caae7e7f23a9bb9e1cee.png";
import imgFrame1412768360 from "figma:asset/080c143b1f822136448a8930ad0891b397a765cc.png";
import imgFrame1412768359 from "figma:asset/d23d57f5d41bd5ac3806a831e0e7f206827d1284.png";
import imgPhotosGrid from "figma:asset/5abf9e2f8e18f101a0c36d92b78420f3703ed0ff.png";
import imgFrame1412769028 from "figma:asset/d1a777abb76cf7d58ff6e2402b71804461e7f617.png";
import imgFrame1412769029 from "figma:asset/5c2d015bae1380a917a4055e7a00985ce4ffdfed.png";
import imgFrame1412768361 from "figma:asset/c8b6a348a90fe36e26fd5bc29c76d2c851cb7700.png";
import imgFrame1412768362 from "figma:asset/17e3f45aec4f10831244967b79866d81e4495aa6.png";
import imgFrame1412768363 from "figma:asset/1610d1f5f2dd0192980d962a5f9526617a675a28.png";
import imgFrame1412768364 from "figma:asset/a41e2bc6731e01d8a22df7c0bc2711e7b37aa6f4.png";

interface PostData {
  id: string;
  type: "memory" | "photos" | "video" | "album";
  title: string;
  subtitle: string;
  isFavorite: boolean;
}

const mockPosts: PostData[] = [
  { id: "1", type: "memory", title: "Trip to paris", subtitle: "shared a memory", isFavorite: false },
  { id: "2", type: "photos", title: "Maldives", subtitle: "shared 3 photos", isFavorite: false },
  { id: "3", type: "video", title: "", subtitle: "shared a video", isFavorite: false },
  { id: "4", type: "album", title: "Pets", subtitle: "shared an Album", isFavorite: false },
  { id: "5", type: "album", title: "Pets", subtitle: "shared an Album", isFavorite: false },
];

function Frame1412769093() {
  return (
    <div className="bg-[position:50%_50%,_0%_0%] bg-gradient-to-l bg-size-[87.5%_67.27%,auto] from-[#69c3cb] overflow-clip relative rounded-[50px] shrink-0 size-12 to-[#5fb7bb]" style={{ backgroundImage: `url('${imgFrame1412769093}')` }}>
      <div className="absolute bg-[#6dc8cd] blur-[2px] filter h-[7px] left-[7px] top-[39px] w-[33px]" />
      <div className="absolute bg-[#6dc8cd] blur-[2px] filter h-[7px] left-[7px] top-px w-[33px]" />
    </div>
  );
}

interface FavouriteProps {
  isFavorite: boolean;
  onToggle: () => void;
}

function Favourite({ isFavorite, onToggle }: FavouriteProps) {
  return (
    <button 
      className="relative shrink-0 size-7 transition-transform duration-200 hover:scale-110 active:scale-95" 
      onClick={onToggle}
      data-name="favourite"
    >
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 28">
        <g id="favourite">
          <path 
            d={svgPaths.p21c7f00} 
            fill={isFavorite ? "#08C225" : "#E0E0E0"} 
            id="Vector" 
            className="transition-colors duration-200"
          />
        </g>
      </svg>
    </button>
  );
}

interface PostHeaderProps {
  title: string;
  subtitle: string;
  isFavorite: boolean;
  onFavoriteToggle: () => void;
}

function PostHeader({ title, subtitle, isFavorite, onFavoriteToggle }: PostHeaderProps) {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-row items-center relative size-full">
        <div className="box-border content-stretch flex items-center justify-between pl-0 pr-2 py-0 relative w-full">
          <div className="content-stretch flex gap-2 items-center justify-start relative shrink-0">
            <Frame1412769093 />
            <div className="content-stretch flex flex-col items-start justify-center relative shrink-0">
              <div className="font-['Inter:Bold',_sans-serif] font-bold leading-[0] not-italic relative shrink-0 text-[#000000] text-[18px] text-nowrap">
                <p className="leading-[22px] whitespace-pre">Bob</p>
              </div>
              <div className="content-stretch flex font-['Inter:Medium',_sans-serif] font-medium gap-1 items-center justify-center leading-[0] not-italic relative shrink-0 text-[12px]">
                <div className="relative shrink-0 text-[rgba(0,0,0,0.5)] text-nowrap">
                  <p className="leading-[15px] whitespace-pre">{subtitle}</p>
                </div>
                <div className="relative shrink-0 text-[#000000] w-[101px]">
                  <p className="leading-[15px]">{title}</p>
                </div>
              </div>
            </div>
          </div>
          <Favourite isFavorite={isFavorite} onToggle={onFavoriteToggle} />
        </div>
      </div>
    </div>
  );
}

function MemoryPost({ post, onFavoriteToggle }: { post: PostData; onFavoriteToggle: () => void }) {
  const [isImageClicked, setIsImageClicked] = useState(false);

  return (
    <div className="bg-[#ffffff] box-border content-stretch flex gap-2.5 h-[498px] items-start justify-center overflow-clip p-[8px] relative rounded-[20px] shrink-0" data-name="Post">
      <div className="content-stretch flex flex-col gap-3 items-start justify-start relative shrink-0 w-[318px]">
        <PostHeader 
          title={post.title} 
          subtitle={post.subtitle} 
          isFavorite={post.isFavorite} 
          onFavoriteToggle={onFavoriteToggle} 
        />
        <div className="content-stretch flex gap-2.5 h-[322px] items-center justify-start relative shrink-0">
          <div 
            className={`h-full relative shrink-0 w-[318px] cursor-pointer transition-transform duration-200 ${isImageClicked ? 'scale-[0.98]' : 'hover:scale-[1.02]'}`}
            onClick={() => setIsImageClicked(!isImageClicked)}
          >
            <div className="absolute content-stretch flex gap-1.5 h-[418px] items-center justify-center top-0 translate-x-[-50%]" style={{ left: "calc(50% + 0.5px)" }}>
              <div className="bg-[#e4e4e4] bg-[position:50%_50%,_50%_50%,_0%_0%] bg-size-[cover,cover,auto] h-[372px] rounded-[9.576px] shrink-0 w-[245px]" style={{ backgroundImage: `url('${imgFrame1412769023}'), url('${imgFrame1412769024}')` }} />
              <div className="bg-[#e4e4e4] bg-[position:50%_50%,_50%_50%,_0%_0%] bg-size-[cover,cover,auto] h-[410px] overflow-clip relative rounded-xl shrink-0 w-[309px]" style={{ backgroundImage: `url('${imgFrame1412769025}'), url('${imgFrame1412769026}')` }}>
                <div className="absolute bottom-0 contents left-0">
                  <div className="absolute bg-gradient-to-b bottom-0 from-[#00000000] h-[148px] left-0 to-[#000000] to-[129.3%] w-[296px]" />
                  <div className="absolute font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] left-[14.82px] not-italic text-[#ffffff] text-[24px] text-nowrap top-[367px]">
                    <p className="leading-[29px] whitespace-pre">Trip to paris</p>
                  </div>
                </div>
              </div>
              <div className="bg-[#e4e4e4] bg-[position:50%_50%,_0%_0%] bg-size-[cover,auto] h-[372px] rounded-[9.221px] shrink-0 w-[244px]" style={{ backgroundImage: `url('${imgFrame1412769027}')` }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PhotosPost({ post, onFavoriteToggle }: { post: PostData; onFavoriteToggle: () => void }) {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <div className="bg-[#ffffff] box-border content-stretch flex gap-2.5 items-start justify-center overflow-clip p-[8px] relative rounded-[20px] shrink-0" data-name="Post">
      <div className="content-stretch flex flex-col gap-3 items-start justify-start relative shrink-0 w-[318px]">
        <PostHeader 
          title={post.title} 
          subtitle={post.subtitle} 
          isFavorite={post.isFavorite} 
          onFavoriteToggle={onFavoriteToggle} 
        />
        <div className="content-stretch flex gap-2.5 h-[322px] items-center justify-start relative shrink-0">
          <div className="h-full overflow-clip relative rounded-xl shrink-0 w-[318px]" data-name="Photos Grid">
            <div 
              className={`absolute bg-center bg-cover bg-no-repeat h-[161px] rounded-md top-0 translate-x-[-50%] w-[159px] cursor-pointer transition-all duration-200 ${selectedImage === 0 ? 'z-10 scale-105 ring-2 ring-blue-400' : 'hover:scale-105'}`}
              style={{ left: "calc(50% - 79.5px)", backgroundImage: `url('${imgFrame1412768358}')` }}
              onClick={() => setSelectedImage(selectedImage === 0 ? null : 0)}
            />
            <div 
              className={`absolute bg-[50%_12.99%] bg-no-repeat bg-size-[194.94%_127.55%] h-[161px] rounded-md top-0 translate-x-[-50%] w-[155px] cursor-pointer transition-all duration-200 ${selectedImage === 1 ? 'z-10 scale-105 ring-2 ring-blue-400' : 'hover:scale-105'}`}
              style={{ left: "calc(50% + 81.5px)", backgroundImage: `url('${imgFrame1412768360}')` }}
              onClick={() => setSelectedImage(selectedImage === 1 ? null : 1)}
            />
            <div 
              className={`absolute bg-center bg-cover bg-no-repeat bottom-0 h-[157px] left-1/2 rounded-md translate-x-[-50%] w-[318px] cursor-pointer transition-all duration-200 ${selectedImage === 2 ? 'z-10 scale-105 ring-2 ring-blue-400' : 'hover:scale-105'}`}
              style={{ backgroundImage: `url('${imgFrame1412768359}')` }}
              onClick={() => setSelectedImage(selectedImage === 2 ? null : 2)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function VideoPost({ post, onFavoriteToggle }: { post: PostData; onFavoriteToggle: () => void }) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="bg-[#ffffff] box-border content-stretch flex gap-2.5 items-start justify-center overflow-clip p-[8px] relative rounded-[20px] shrink-0" data-name="Post">
      <div className="content-stretch flex flex-col gap-3 items-start justify-start relative shrink-0 w-[318px]">
        <PostHeader 
          title={post.title} 
          subtitle={post.subtitle} 
          isFavorite={post.isFavorite} 
          onFavoriteToggle={onFavoriteToggle} 
        />
        <div className="content-stretch flex gap-2.5 h-[322px] items-center justify-start relative shrink-0">
          <div 
            className="bg-[position:50%_50%,_0%_0%] bg-[rgba(228,228,228,0)] bg-size-[cover,auto] h-full overflow-clip relative rounded-xl shrink-0 w-[318px] cursor-pointer" 
            style={{ backgroundImage: `url('${imgPhotosGrid}')` }}
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {!isPlaying && (
              <div className="absolute bg-[rgba(0,0,0,0.6)] overflow-clip rounded-[116.747px] size-11 translate-x-[-50%] translate-y-[-50%] transition-all duration-200 hover:scale-110" style={{ top: "calc(50% + 131px)", left: "calc(50% + 129px)" }}>
                <div className="absolute size-[24.75px] top-1/2 translate-x-[-50%] translate-y-[-50%]" style={{ left: "calc(50% + 1.031px)" }}>
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 25">
                    <path d={svgPaths.p1b0b4e80} fill="white" />
                  </svg>
                </div>
              </div>
            )}
            {isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded-xl">
                <div className="text-white text-lg">Playing video...</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function AlbumPost({ post, onFavoriteToggle, variant = "pets1" }: { post: PostData; onFavoriteToggle: () => void; variant?: "pets1" | "pets2" }) {
  const [selectedSection, setSelectedSection] = useState<number | null>(null);

  if (variant === "pets1") {
    return (
      <div className="bg-[#ffffff] box-border content-stretch flex gap-2.5 items-start justify-center overflow-clip p-[8px] relative rounded-[20px] shrink-0" data-name="Post">
        <div className="content-stretch flex flex-col gap-3 items-start justify-start relative shrink-0 w-[318px]">
          <PostHeader 
            title={post.title} 
            subtitle={post.subtitle} 
            isFavorite={post.isFavorite} 
            onFavoriteToggle={onFavoriteToggle} 
          />
          <div className="content-stretch flex gap-2.5 h-[322px] items-center justify-start relative shrink-0">
            <div className="h-full relative shrink-0 w-[318px]" data-name="Photos Grid">
              <div 
                className={`absolute bg-[#e4e4e4] bg-[position:0%_0%,_0%_0%,_50%_50%,_0%_0%] bg-size-[auto,auto,cover,auto] h-[278px] left-6 rounded-[10.189px] top-0 w-[270px] cursor-pointer transition-all duration-200 ${selectedSection === 0 ? 'z-10 scale-105 ring-2 ring-blue-400' : 'hover:scale-105'}`}
                style={{ backgroundImage: `linear-gradient(90deg, rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.2) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.2) 100%), url('${imgFrame1412769027}')` }}
                onClick={() => setSelectedSection(selectedSection === 0 ? null : 0)}
              />
              <div 
                className={`absolute bg-[#00000033] bg-[position:0%_0%,_51.9%_113.2%] bg-size-[auto,168.12%_108.47%] h-[306px] left-[11px] rounded-[11.17px] top-2.5 w-[296px] cursor-pointer transition-all duration-200 ${selectedSection === 1 ? 'z-10 scale-105 ring-2 ring-blue-400' : 'hover:scale-105'}`}
                style={{ backgroundImage: `url('${imgFrame1412769028}')` }}
                onClick={() => setSelectedSection(selectedSection === 1 ? null : 1)}
              />
              <div 
                className={`absolute bg-[34%_39.98%] bg-no-repeat bg-size-[195.6%_136.48%] bottom-0 h-[304px] left-1/2 overflow-clip rounded-xl translate-x-[-50%] w-[318px] cursor-pointer transition-all duration-200 ${selectedSection === 2 ? 'z-10 scale-105 ring-2 ring-blue-400' : 'hover:scale-105'}`}
                style={{ backgroundImage: `url('${imgFrame1412769029}')` }}
                onClick={() => setSelectedSection(selectedSection === 2 ? null : 2)}
              >
                <div className="absolute contents left-0 top-[180px]">
                  <div className="absolute bg-gradient-to-b from-[#00000000] h-[124px] left-0 to-[#000000] to-[129.3%] top-[180px] w-[318px]" />
                  <div className="absolute font-['Inter:Semi_Bold',_sans-serif] font-semibold h-[24.297px] leading-[0] left-4 not-italic text-[#ffffff] text-[24px] top-[262.13px] w-[52px]">
                    <p className="leading-[29px]">Pets</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#ffffff] box-border content-stretch flex gap-2.5 items-start justify-center overflow-clip p-[8px] relative rounded-[20px] shrink-0" data-name="Post">
      <div className="content-stretch flex flex-col gap-3 items-start justify-start relative shrink-0 w-[318px]">
        <PostHeader 
          title={post.title} 
          subtitle={post.subtitle} 
          isFavorite={post.isFavorite} 
          onFavoriteToggle={onFavoriteToggle} 
        />
        <div className="content-stretch flex gap-2.5 h-[322px] items-center justify-start relative shrink-0">
          <div className="h-full overflow-clip relative rounded-xl shrink-0 w-[318px]" data-name="Photos Grid">
            <div 
              className={`absolute bg-center bg-cover bg-no-repeat h-[161px] left-0 rounded-md top-0 w-[159px] cursor-pointer transition-all duration-200 ${selectedSection === 0 ? 'z-10 scale-105 ring-2 ring-blue-400' : 'hover:scale-105'}`}
              style={{ backgroundImage: `url('${imgFrame1412768361}')` }}
              onClick={() => setSelectedSection(selectedSection === 0 ? null : 0)}
            />
            <div 
              className={`absolute bg-center bg-cover bg-no-repeat h-[157px] left-0 rounded-md top-[165px] w-[159px] cursor-pointer transition-all duration-200 ${selectedSection === 1 ? 'z-10 scale-105 ring-2 ring-blue-400' : 'hover:scale-105'}`}
              style={{ backgroundImage: `url('${imgFrame1412768362}')` }}
              onClick={() => setSelectedSection(selectedSection === 1 ? null : 1)}
            />
            <div 
              className={`absolute bg-center bg-cover bg-no-repeat h-[161px] left-[163px] rounded-md top-0 w-[156px] cursor-pointer transition-all duration-200 ${selectedSection === 2 ? 'z-10 scale-105 ring-2 ring-blue-400' : 'hover:scale-105'}`}
              style={{ backgroundImage: `url('${imgFrame1412768363}')` }}
              onClick={() => setSelectedSection(selectedSection === 2 ? null : 2)}
            />
            <div 
              className={`absolute bg-center bg-cover bg-no-repeat h-[157px] left-[163px] overflow-clip rounded-md top-[165px] w-[156px] cursor-pointer transition-all duration-200 ${selectedSection === 3 ? 'z-10 scale-105 ring-2 ring-blue-400' : 'hover:scale-105'}`}
              style={{ backgroundImage: `url('${imgFrame1412768364}')` }}
              onClick={() => setSelectedSection(selectedSection === 3 ? null : 3)}
            >
              <div className="absolute bg-[rgba(0,0,0,0.6)] overflow-clip rounded-[116.747px] size-11 translate-x-[-50%] translate-y-[-50%]" style={{ top: "calc(50% + 50px)", left: "calc(50% + 48.5px)" }}>
                <div className="absolute font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic text-[#ffffff] text-[14px] text-nowrap" style={{ top: "calc(50% - 9px)", left: "calc(50% - 10.5px)" }}>
                  <p className="leading-[17px] whitespace-pre">+5</p>
                </div>
              </div>
              <div className="absolute bg-[rgba(0,0,0,0.6)] overflow-clip rounded-[98.173px] size-[37px] translate-x-[-50%] translate-y-[-50%]" style={{ top: "calc(50% + 140.5px)", left: "calc(50% + 109.5px)" }}>
                <div className="absolute font-['Inter:Medium',_sans-serif] font-medium leading-[0] not-italic text-[#ffffff] text-[14px] text-nowrap" style={{ top: "calc(50% - 8.5px)", left: "calc(50% - 9.5px)" }}>
                  <p className="leading-[17px] whitespace-pre">+5</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Header() {
  const [notificationCount, setNotificationCount] = useState(3);

  return (
    <div className="absolute h-[110px] top-0 translate-x-[-50%] w-[375px]" data-name="Header" style={{ left: "calc(50% + 1px)" }}>
      <div className="absolute content-stretch flex flex-col items-start justify-start left-0 top-0 w-[375px]" data-name="System / Status bar">
        <div className="h-11 relative shrink-0 w-full">
          <div className="flex flex-col items-center justify-center relative size-full">
            <div className="box-border content-stretch flex flex-col h-11 items-center justify-center pl-8 pr-[15px] py-0 relative w-full">
              <div className="h-[11.333px] relative shrink-0 w-[349.615px]">
                <div className="absolute h-[11.096px] left-0 top-[0.12px] w-[32.015px]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 33 12">
                    <path clipRule="evenodd" d={svgPaths.p16413f80} fill="black" fillRule="evenodd" />
                  </svg>
                </div>
                <div className="absolute h-[11.333px] left-[265.02px] top-0 w-[66.6px]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 67 12">
                    <path d={svgPaths.p23da22c0} fill="black" />
                    <path d={svgPaths.p3954c380} fill="black" />
                    <g>
                      <rect height="10.3333" opacity="0.35" rx="2.16667" stroke="black" width="21" x="42.7724" y="0.5" />
                      <path d={svgPaths.p3c7eab00} fill="black" opacity="0.4" />
                      <rect fill="black" height="7.33333" rx="1.33333" width="18" x="44.2724" y="2" />
                    </g>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute box-border content-stretch flex flex-col gap-1 items-start justify-start px-0 py-2 top-[50px] translate-x-[-50%] w-[366px]" style={{ left: "calc(50% - 0.5px)" }}>
        <div className="content-stretch flex items-center justify-between relative shrink-0 w-[340px]">
          <div className="box-border content-stretch flex gap-2.5 items-center justify-center px-4 py-0 relative shrink-0">
            <div className="font-['Inter:Bold',_sans-serif] font-bold leading-[0] not-italic relative shrink-0 text-[#000000] text-[28px] text-nowrap tracking-[-1px]">
              <p className="leading-[29px] whitespace-pre">Feed</p>
            </div>
          </div>
          <button 
            className="relative shrink-0 size-10 transition-transform duration-200 hover:scale-110 active:scale-95" 
            onClick={() => setNotificationCount(0)}
          >
            <div className="absolute inset-[-10%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 48">
                <circle cx="24" cy="24" fill="white" r="24" />
                <path d={svgPaths.p2de76100} stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                <path d={svgPaths.pa38d380} stroke="black" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
              </svg>
            </div>
            {notificationCount > 0 && (
              <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {notificationCount}
              </div>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function FeedPrototype() {
  const [posts, setPosts] = useState<PostData[]>(mockPosts);

  const toggleFavorite = (postId: string) => {
    setPosts(prevPosts =>
      prevPosts.map(post =>
        post.id === postId ? { ...post, isFavorite: !post.isFavorite } : post
      )
    );
  };

  const renderPost = (post: PostData) => {
    const commonProps = {
      post,
      onFavoriteToggle: () => toggleFavorite(post.id)
    };

    switch (post.type) {
      case "memory":
        return <MemoryPost key={post.id} {...commonProps} />;
      case "photos":
        return <PhotosPost key={post.id} {...commonProps} />;
      case "video":
        return <VideoPost key={post.id} {...commonProps} />;
      case "album":
        return <AlbumPost key={post.id} {...commonProps} variant={post.id === "4" ? "pets1" : "pets2"} />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-neutral-50 relative size-full" data-name="Feed">
      <div className="absolute h-[812px] left-1/2 top-0 translate-x-[-50%] w-[375px]">
        <div className="absolute box-border content-stretch flex flex-col gap-5 items-start justify-start left-1/2 px-5 py-0 top-[123px] translate-x-[-50%]">
          {posts.map(renderPost)}
        </div>
        <Header />
      </div>
    </div>
  );
}