const features = [
  {
    id: 1,
    title: 'AI Video Production',
    description: 'Concept-driven video for campaigns, product launches, social content, and brand storytelling.',
    expandedText: 'We combine creative direction, generative video, editing, motion, sound, and human finishing to produce work that feels intentional—not automated.'
  },
  {
    id: 2,
    title: 'Campaign Creative',
    description: 'A connected system of video, imagery, and cutdowns built for every channel your audience uses.',
    expandedText: 'Turn one strong campaign idea into a flexible library of launch films, paid-social variations, stills, and platform-ready formats.'
  },
  {
    id: 3,
    title: 'Creative Strategy',
    description: 'Clear concepts, visual direction, and production plans grounded in your brand and business goals.',
    expandedText: 'We help define the audience, message, creative territory, and deliverables before production begins, giving every asset a reason to exist.'
  },
  {
    id: 4,
    title: 'Rapid Prototyping',
    description: 'Explore more creative directions before committing budget to a full production.',
    expandedText: 'We use AI to test scripts, storyboards, styles, and motion quickly so your team can make confident decisions earlier.'
  },
  {
    id: 5,
    title: 'AI Workflow Design',
    description: 'Repeatable creative systems that fit the way your marketing and production teams already work.',
    expandedText: 'From tool selection to prompt libraries, review loops, and asset organization, we design workflows your team can actually sustain.'
  },
  {
    id: 6,
    title: 'Team Enablement',
    description: 'Hands-on consulting and training for teams ready to use AI with more confidence and control.',
    expandedText: 'We translate a fast-moving tool landscape into practical playbooks, guided sessions, and recommendations tailored to your goals.'
  }
];

export const FeaturesSection = () => {
  return (
    <div className="max-w-6xl mx-5 space-y-6">
      {features.map(feature => (
        <div key={feature.id} className="bg-gray-800 bg-opacity-80 rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow duration-300 text-white">
          <h3 className="text-lg font-bold text-white">{feature.title}</h3>
          <p className="text-gray-300">{feature.description}</p>
          <details className="mt-4">
            <summary className="cursor-pointer text-relix-green">Learn more</summary>
            <p className="text-gray-400 mt-2">{feature.expandedText}</p>
          </details>
        </div>
      ))}
    </div>
  );
};
