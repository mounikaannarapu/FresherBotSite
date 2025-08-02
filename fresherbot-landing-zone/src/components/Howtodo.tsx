import React, { useState } from 'react';

function Howtodo() {
  const [activeStep, setActiveStep] = useState(1);

  const steps = [
    {
      number: "01",
      title: "CRT, LMS, CST Assessment",
      description: "The CRT, LMS, and CST assessments are designed to evaluate students across various stages of their learning journey.",
      content: (
        <div className="bg-card text-foreground rounded-2xl p-8 shadow-lg">
          <div className="space-y-6">
            <h3 className="text-xl font-semibold">Candidates</h3>
            <div className="flex gap-2">
              <div className="bg-muted px-4 py-2 rounded-full text-sm">joe@gmail.com</div>
              <div className="bg-muted px-4 py-2 rounded-full text-sm">maya@gmail.com</div>
            </div>
            <div className="space-y-3">
              <h3 className="text-xl font-semibold">Subject</h3>
              <input
                type="text"
                value="Invitation to Equip's Developer Assessment"
                className="w-full p-3 border border-border rounded-xl bg-muted text-foreground"
                readOnly
              />
            </div>
            <div className="space-y-3">
              <h3 className="text-xl font-semibold">Email Body</h3>
              <div className="p-5 bg-muted rounded-xl text-muted-foreground space-y-3">
                <p>Hello there,</p>
                <p>
                  Congratulations on being shortlisted. Here is the link:{" "}
                  <a href="#" className="text-blue-600 dark:text-blue-400 underline">Assessment Link</a>
                </p>
                <p>The assessment will take roughly 30 minutes and will need camera and microphone access.</p>
                <p>All the best!</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      number: "02",
      title: "Candidates attempt remotely",
      description: "Candidates complete the assessment at their convenience.",
      content: (
        <div className="bg-card text-foreground rounded-2xl p-8 shadow-lg space-y-6">
          {[
            { name: "John Doe", status: "In Progress", time: "Started 2 hours ago", badge: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-200" },
            { name: "Sarah Smith", status: "Completed", time: "Completed 1 hour ago", badge: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200" },
            { name: "Mike Johnson", status: "Pending", time: "Not started", badge: "bg-muted text-muted-foreground" },
          ].map((entry, idx) => (
            <div key={idx} className="flex items-center justify-between border-b border-border pb-4">
              <div>
                <h3 className="font-semibold">{entry.name}</h3>
                <p className="text-sm text-muted-foreground">{entry.time}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${entry.badge}`}>{entry.status}</span>
            </div>
          ))}
        </div>
      )
    },
    {
      number: "03",
      title: "Shortlist only the best",
      description: "Review and analyze candidate performance.",
      content: (
        <div className="bg-card text-foreground rounded-2xl p-8 shadow-lg space-y-6">
          {[
            { name: "Sarah Smith", initials: "SS", score: "98%" },
            { name: "John Doe", initials: "JD", score: "85%" },
          ].map((candidate, idx) => (
            <div key={idx} className="flex items-center justify-between border-b border-border pb-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 dark:text-blue-200 font-semibold">{candidate.initials}</span>
                </div>
                <div>
                  <h3 className="font-semibold">{candidate.name}</h3>
                  <p className="text-sm text-muted-foreground">{candidate.score} Score</p>
                </div>
              </div>
              <button className="px-4 py-2 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-colors">
                Shortlist
              </button>
            </div>
          ))}
        </div>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-[#F1EDFF] to-[#8F76FF] dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 transition-colors">
      <div className="max-w-6xl mx-auto px-4 py-16 relative z-10">
        <div className="mb-4">
          <span className="inline-block px-4 py-1 bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200 rounded-full text-sm font-medium">
            HOW IT WORKS
          </span>
        </div>

        <h1 className="text-5xl mb-16 font-bold text-gray-900 dark:text-white">
          Only 3 Steps? It’s Like<br />We’re Spoiling You!
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            {steps.map((step) => (
              <div
                key={step.number}
                className={`p-6 rounded-2xl cursor-pointer transition-all ${
                  activeStep === parseInt(step.number)
                    ? 'bg-[#8F76FF] text-white shadow-lg'
                    : 'bg-white dark:bg-muted hover:bg-[#BEB2F3] dark:hover:bg-muted/60 text-gray-800 dark:text-white shadow'
                }`}
                onClick={() => setActiveStep(parseInt(step.number))}
              >
                <div className="flex items-start gap-4">
                  <span className={`text-xl font-bold ${
                    activeStep === parseInt(step.number) ? 'text-white' : 'text-[#8F76FF] dark:text-[#C2B4FF]'
                  }`}>
                    {step.number}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold">{step.title}</h3>
                    <p className={`${activeStep === parseInt(step.number) ? 'text-blue-100' : 'text-muted-foreground'}`}>
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="relative">
            {steps.map((step) => (
              <div
                key={step.number}
                className={`${activeStep === parseInt(step.number) ? 'block' : 'hidden'}`}
              >
                {step.content}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Howtodo;
