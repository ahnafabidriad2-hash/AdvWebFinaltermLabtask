// TODO: replace these two values with your own name and student ID.
const STUDENT_NAME = "Your Name";
const STUDENT_ID = "Your ID";

export default function AboutPage() {
  return (
    <>
      <h1 className="text-4xl font-bold">About</h1>
      <p className="max-w-2xl text-neutral-700 dark:text-neutral-300">
        Product Inventory is a Next.js dashboard for viewing and managing the products of an
        e-commerce store. The data comes from a NestJS API.
      </p>
      <p>Name: {STUDENT_NAME}</p>
      <p>ID: {STUDENT_ID}</p>
    </>
  );
}
