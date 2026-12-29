import Hero from "@/components/Hero";

export const metadata = { title: "Page not found | Weshanu Holdings" };

export default function NotFound() {
  return (<Hero
    eyebrow="404"
    title="Page not found"
    description="The page you are looking for does not exist or has moved. Explore our projects, industry guides and calculators instead."
    actions={[{ label: "Return home", href: "/", primary: true }, { label: "Contact us", href: "/contact" }]}
    compact
  />);
}
