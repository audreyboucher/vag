interface TagProps {
  text: string;
}

export function Tag({ text }: Readonly<TagProps>) {
  return (
    <span className="flex items-center h-4.5 px-2.5 bg-primary text-main text-tag rounded-full uppercase">
      {text}
    </span>
  );
}
