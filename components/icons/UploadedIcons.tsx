function ImgIcon({ src, size = 24 }: { src: string; size?: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return (
    <img
      src={src}
      alt=""
      style={{ width: size, height: size, objectFit: "contain" }}
      draggable={false}
    />
  );
}

export function ComputerImgIcon({ size }: { size?: number }) {
  return <ImgIcon src="/pcicon.png" size={size} />;
}

export function ChromeImgIcon({ size }: { size?: number }) {
  return <ImgIcon src="/chomeicon.png" size={size} />;
}

export function FolderImgIcon({ size }: { size?: number }) {
  return <ImgIcon src="/foldericon.png" size={size} />;
}

export function ImageFileImgIcon({ size }: { size?: number }) {
  return <ImgIcon src="/imageicon.png" size={size} />;
}

export function TrashImgIcon({ size }: { size?: number }) {
  return <ImgIcon src="/papeleraicon.png" size={size} />;
}

export function FileImgIcon({ size }: { size?: number }) {
  return <ImgIcon src="/archiveicon.png" size={size} />;
}

export function WindowsImgLogo({ size }: { size?: number }) {
  return <ImgIcon src="/windownsicon.png" size={size} />;
}
