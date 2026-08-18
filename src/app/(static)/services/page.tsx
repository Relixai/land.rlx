import Footer from '@/components/footer'
import { Navbar } from "@/components/navbar";
import Link from 'next/link';

export default function Services() {
    return (
        <div className="min-h-screen bg-gray-900 text-white">
            <div className="max-w-5xl mx-auto p-4 space-y-6">
                <Navbar />
                <h1 className="text-4xl font-bold text-green-400 mt-8 mb-4">AI media production, built around the brief.</h1>
                <p className="mb-8 text-lg text-gray-300">
                    Relix partners with brands, agencies, and creative teams to turn ideas into distinctive video and campaign media—and to build the AI workflows behind the work.
                </p>

                <section className="p-6 bg-gray-800 rounded-lg shadow-md">
                    <h2 className="text-2xl font-bold text-green-300 mb-4">What we make</h2>
                    <ul className="list-disc space-y-3 pl-6 text-gray-300">
                        <li><strong>AI video:</strong> launch films, product stories, brand films, explainers, and short-form social content.</li>
                        <li><strong>Campaign systems:</strong> a connected family of hero assets, cutdowns, stills, and channel-specific variations.</li>
                        <li><strong>Creative prototypes:</strong> scripts, storyboards, style frames, and motion tests that make ambitious ideas tangible early.</li>
                        <li><strong>Custom production:</strong> hybrid workflows that combine generative tools with editing, design, sound, and human finishing.</li>
                    </ul>
                </section>

                <section className="p-6 bg-gray-800 rounded-lg shadow-md">
                    <h2 className="text-2xl font-bold text-green-300 mb-4">How we work</h2>
                    <div className="space-y-4 text-gray-300">
                        <p><strong>1. Define the idea.</strong> We align on the audience, message, creative direction, scope, and measures of success.</p>
                        <p><strong>2. Build and refine.</strong> We develop concepts quickly, then shape the strongest direction through production and review.</p>
                        <p><strong>3. Finish and deliver.</strong> We edit, polish, version, and package the work for the channels where it needs to perform.</p>
                    </div>
                </section>

                <section className="p-6 bg-gray-800 rounded-lg shadow-md">
                    <h2 className="text-2xl font-bold text-green-300 mb-4">Consulting and creative systems</h2>
                    <p className="mb-4 text-gray-300">
                        For teams building their own AI capability, we provide practical guidance on model and tool selection, production workflows, prompt systems, review standards, and team adoption.
                    </p>
                    <p className="text-gray-300">
                        The result is a playbook built around your brand, your people, and the work you need to ship—not a generic list of tools.
                    </p>
                </section>

                <section className="p-6 bg-gray-800 rounded-lg shadow-md">
                    <h2 className="text-2xl font-bold text-green-300 mb-4">Ways to work together</h2>
                    <ul className="list-disc space-y-3 pl-6 text-gray-300">
                        <li><strong>Creative sprint:</strong> rapidly define and prototype a campaign or content direction.</li>
                        <li><strong>Production project:</strong> take a defined brief from concept through final delivery.</li>
                        <li><strong>Ongoing studio partner:</strong> maintain a steady pipeline of creative production, testing, and iteration.</li>
                    </ul>
                    <p className="mt-6">
                        Have a brief—or just an ambitious starting point? <Link href="/contact" className="text-blue-400 hover:text-blue-300">Start a conversation</Link>.
                    </p>
                </section>
                <Footer />
            </div>
        </div>
    );
}
