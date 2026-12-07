import Image from "next/image";

const projectImages = {
  office: { width: 1088, height: 1280, alt: "White office interior with a black staircase and glass partitions" },
  showroom: { width: 1088, height: 1056, alt: "Leather goods displayed against pale walls and dark shelving" },
  accessories: { width: 1600, height: 1248, alt: "Six sculptural leather accessories on a pale background" },
  headquarters: { width: 2304, height: 1280, alt: "Curved timber tables and green chairs in a shared workspace" },
};

export function ProjectImage({ id, alt: localizedAlt, sizes, className }) {
  const { width, height, alt } = projectImages[id];
  return (
    <Image
      width={width}
      height={height}
      alt={localizedAlt ?? alt}

      className={className}
      src={`/oone/${id}.webp`}
      sizes={sizes}
    />
  );
}
