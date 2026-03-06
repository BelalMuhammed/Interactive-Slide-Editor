export interface Slide {
  id: number;
  title: string;
  thumbnail: string;
}

export interface EditorElement {
  id: number;
  type: "text" | "image";
  x: number;
  y: number;
}
