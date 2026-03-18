export interface ProfileImageUploadProps {
  src: string | undefined;
  alt: string;
  onChange: (file: File) => void;
}
