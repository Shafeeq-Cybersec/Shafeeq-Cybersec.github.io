import React from 'react';
import profile from '../data/profile.json';

export function SelectedWork() {
  return (
    <div className="space-y-3">
      <p>
        In my <a className="text-blue-400 underline" href="https://shafeeq-cybersecblogs.vercel.app/articles/cve-2024-3094-investigating-the-xz-supply-chain-backdoor">XZ backdoor investigation</a>,
        I found a compromised library on a Linux lab host. Checking the running SSH service showed it was using the legitimate library.
      </p>
      <p>
        <a className="text-blue-400 underline" href="https://github.com/Shafeeq-Cybersec/CyberTwin">CyberTwin</a> explores a related question for defenders.
        If one asset is compromised, which connected systems could be affected? The project maps those relationships in a graph.
      </p>
    </div>
  );
}

// The build includes this public profile in the initial HTML, before React starts.
export function PortfolioSummary() {
  return (
    <main className="mx-auto max-w-3xl space-y-5 px-6 py-16 text-gray-200">
      <h1 className="hero-name">{profile.name}</h1>
      <p>{profile.intro}</p>
      <h2 className="text-2xl font-semibold">Selected work</h2>
      <SelectedWork />
      <p className="flex flex-wrap gap-5 text-blue-400 underline">
        <a href="https://shafeeq-cybersecblogs.vercel.app/">ShafeeqBlogs</a>
        <a href="https://github.com/Shafeeq-Cybersec">GitHub</a>
        <a href="https://www.linkedin.com/in/shafeeq-cybersec/">LinkedIn</a>
      </p>
    </main>
  );
}
