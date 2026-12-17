import Link from "next/link";

export default function FrequentlyAskedQuestions() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold">LifeSciJobs frequently asked questions</h1>
      <h2 className="mt-8 text-xl font-semibold">Where do I apply?</h2>
      <p className="mt-2">Read the instructions on the listing and apply with the employer.</p>
      <h2 className="mt-6 text-xl font-semibold">How can I ask about my account?</h2>
      <Link className="mt-2 inline-block underline" href="/contact">Open the LifeSciJobs contact page</Link>
    </main>
  );
}
