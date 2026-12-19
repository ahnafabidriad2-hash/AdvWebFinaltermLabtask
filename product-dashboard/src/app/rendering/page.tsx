import TextLink from "@/custom_components/TextLink";

const pages = [
  { href: "/rendering/csr", name: "CSR", where: "Browser", when: "After the page opens" },
  { href: "/rendering/ssr", name: "SSR", where: "Server", when: "On every request" },
  { href: "/rendering/ssg", name: "SSG", where: "Server", when: "Once, during the build" },
];

export default function RenderingPage() {
  return (
    <>
      <h1 className="text-4xl font-bold">Rendering</h1>
      <p>The same product list, loaded in three different ways.</p>
      <table className="w-full max-w-2xl border-collapse text-left">
        <thead>
          <tr className="border-b-2 border-neutral-900 dark:border-neutral-100">
            <th className="py-2 pr-4">Page</th>
            <th className="py-2 pr-4">Loaded by</th>
            <th className="py-2">When</th>
          </tr>
        </thead>
        <tbody>
          {pages.map((page) => (
            <tr key={page.href} className="border-b border-neutral-400 dark:border-neutral-500">
              <td className="py-3 pr-4">
                <TextLink href={page.href}>{page.name}</TextLink>
              </td>
              <td className="py-3 pr-4">{page.where}</td>
              <td className="py-3">{page.when}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
