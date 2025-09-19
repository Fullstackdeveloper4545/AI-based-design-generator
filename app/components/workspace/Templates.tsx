import TemplateCard from "./TemplateCard";

interface TemplatesProps {
  handleGenerateTemplate: () => void;
}


export default function Templates({
  handleGenerateTemplate,
}: TemplatesProps) {
  return (
    <div className="bg-[#6E6E6E] absolute top-[-15px] left-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-2 z-10">
      {templateData.map((template) => (
        <TemplateCard
          key={template.icon}
          icon={template.icon}
          title={template.title}
          description={template.descriptions}
          features={template.features}
          price={template.price}
          color={template.color}
          handleGenerateTemplate={handleGenerateTemplate}
        />
      ))}
    </div>
  );
}

const templateData = [
  {
    icon: "/facebook.png",
    title: "Facebook",
    descriptions: ["Social media", "Add friends", "Upload photos"],
    features: 54,
    price: "100,000",
    color: "#4267B2",
  },
  {
    icon: "/instagram.png",
    title: "Instagram",
    descriptions: ["Social media", "Add followers", "Upload photos/videos"],
    features: 54,
    price: "100,000",
    color: "#E1306C",
  },
  {
    icon: "/airbnb.png",
    title: "Airbnb",
    descriptions: ["Make bookings", "Save favorites", "List properties"],
    features: 54,
    price: "100,000",
    color: "#FF5A5F",
  },
  {
    icon: "/twitch.png",
    title: "Twitch",
    descriptions: ["Watch livestreams", "Chat with gamers", "Follow channels"],
    features: 54,
    price: "100,000",
    color: "#6441A4",
  },
  {
    icon: "/tinder.png",
    title: "Tinder",
    descriptions: ["Swipe profiles", "Match with others", "Chat and connect"],
    features: 54,
    price: "100,000",
    color: "#FF5864",
  },
  {
    icon: "/tumblr.png",
    title: "Tumblr",
    descriptions: ["Create blogs", "Share content", "Find communities"],
    features: 54,
    price: "100,000",
    color: "#35465C",
  },
];
