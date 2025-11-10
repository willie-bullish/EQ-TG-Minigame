import { useState, useEffect } from "react";

function ImageWithFallback({ url, name }: { url: string, name: string }) {
  const [imgError, setImgError] = useState(false);
  const [imgSrc] = useState(url);

  useEffect(() => {
    const checkImageUrl = async () => {
      try {
        const response = await fetch(`https://api.eqcoin.cc/proxy-image?url=${url}`);
        if (!response.ok) {
          setImgError(true);
        }
      } catch (error) {
        setImgError(true);
      }
    };
    checkImageUrl();
  }, [url]);


  return (
    <div className="relative w-full h-full">
      {!imgError ? (
        <img
          src={imgSrc}
          alt={name}
          onError={() => setImgError(true)}
          className="rounded-lg object-cover w-full h-full"
          style={{ display: imgError ? 'none' : 'block' }}
        />
      ) : (
        <div className="w-full h-full flex justify-center items-center bg-gray-300 text-black rounded-lg">
          <p className="font-roboto font-black capitalize text-3xl">
            {name?.slice(0, 1)}
          </p>
        </div>
      )}
    </div>
  );
}

export default ImageWithFallback;