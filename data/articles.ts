type Article = {
  slug: string
  category: string
  title: string
  summary: string
  sections: { title: string; text: string }[]
}

export const articles: Article[] = [
  {
    slug: 'why-a-professional-website-matters',
    category: 'Web development',
    title: 'Why Every Business Needs a Professional Website',
    summary:
      'A practical guide to creating a credible destination where people can understand your offer and enquire.',
    sections: [
      {
        title: 'Answer the questions people bring',
        text: 'Customers want to know what you offer, whom you serve, and what happens after they contact you. A professional website gives those answers a permanent home. Start with your most common sales questions and use them to shape the navigation and content.',
      },
      {
        title: 'Make the next step easy',
        text: 'Choose a primary action for each page. A visitor reading about a service may be ready to ask for a quote, while someone comparing approaches might need an example first. Keep key information easy to read on a phone and use clear link and button labels.',
      },
      {
        title: 'Build for the team that runs it',
        text: 'Agree who publishes content, checks enquiries and handles updates. A fast, well-structured site with an editorial workflow will stay useful as your offer changes. Track visits to important pages and completed actions so improvements can follow evidence.',
      },
    ],
  },
  {
    slug: 'ai-automation-for-small-businesses',
    category: 'AI & automation',
    title: 'How AI Automation Can Transform Small Businesses',
    summary:
      'Start with one repetitive workflow, define a review step and measure where time is actually saved.',
    sections: [
      {
        title: 'Choose a process you can describe',
        text: 'Look for a task that repeats often, uses predictable inputs and has a clear owner. Examples include sorting enquiries, drafting summaries or collecting details for a CRM record. Map how the task works today and identify where delays or errors tend to occur.',
      },
      {
        title: 'Decide who checks what',
        text: 'Define which cases can follow a standard path and when the workflow should send work to a person. Test with representative examples, including incomplete and unusual inputs. Apply access controls and keep sensitive data out of tools your organisation has not approved.',
      },
      {
        title: 'Measure the workflow over time',
        text: 'Record how long the original process takes and what counts as an acceptable result. After rollout, track review effort, exceptions and the quality of handoffs. If people spend their time correcting the system, narrow the task or improve its inputs before expanding it.',
      },
    ],
  },
  {
    slug: 'website-vs-web-application',
    category: 'Digital strategy',
    title: 'Website vs Web Application: What Does Your Business Need?',
    summary:
      'Choose the right first release by sorting information needs from tasks visitors need to complete.',
    sections: [
      {
        title: 'Understand the goal of the visit',
        text: 'A website often helps people learn, compare or make contact. An application often helps someone complete an ongoing task such as booking, managing an account or reviewing a work queue. Start by writing down the core visitor actions.',
      },
      {
        title: 'Consider the cost of complexity',
        text: 'Accounts, permissions, saved data and connected services add obligations for privacy, reliability and support. A simple enquiry or integration may cover the business need if visitors rarely return to manage information themselves.',
      },
      {
        title: 'Sequence the work',
        text: 'Test the simplest journey you can operate reliably. If usage shows that staff or customers need access to self-service tools, define a small application scope around the highest-value task and expand it after learning from real use.',
      },
    ],
  },
  {
    slug: 'choose-a-technology-partner',
    category: 'Digital strategy',
    title: 'How to Choose the Right Technology Partner',
    summary:
      'The questions that reveal how a potential partner scopes work, communicates and hands it over.',
    sections: [
      {
        title: 'Start with how they listen',
        text: 'A first conversation should cover what your business needs, who will use the solution and what success looks like. Ask how they would verify their assumptions and what information they would need before committing to a scope.',
      },
      {
        title: 'Review the way they work',
        text: 'Ask to see how requirements, decisions and risks are recorded. Discuss who reviews the work, how feedback affects timelines and what happens if an integration is unavailable. Clear ownership makes it easier to resolve issues before they accumulate.',
      },
      {
        title: 'Plan the handover up front',
        text: 'Clarify access to source code, accounts and data. Find out what documentation, training and warranty or support arrangements are included. The people who will operate the solution should understand how it works before launch.',
      },
    ],
  },
  {
    slug: 'digital-transformation-for-smes',
    category: 'Digital strategy',
    title: 'Digital Transformation for Small and Medium Businesses',
    summary:
      'A practical way to prioritise operational improvements without replacing every system at once.',
    sections: [
      {
        title: 'Find a bottleneck worth fixing',
        text: 'Map how a customer request or order moves through the business. Look for repeated entry, confusing handoffs and gaps in ownership. Ask the people who do the work which problems cost them the most time.',
      },
      {
        title: 'Make changes people can adopt',
        text: 'Agree on a small first project and the behaviours it should make easier. Assign a process owner, test with real examples and prepare a fallback. Introduce the change to a small group so training and support are manageable.',
      },
      {
        title: 'Use what you learn to guide expansion',
        text: 'Compare results with the previous process and collect feedback from the team. Improve weak points before moving to another workflow. A shared view of data ownership and interfaces makes later projects easier to connect.',
      },
    ],
  },
  {
    slug: 'turning-visitors-into-enquiries',
    category: 'Web development',
    title: 'Turning Website Visitors into Business Enquiries',
    summary:
      'Improve the steps between a first visit and a useful conversation with your business.',
    sections: [
      {
        title: 'Match pages to visitor intent',
        text: 'Someone searching for a service needs a clear explanation of who it is for, what it includes and how to start. Show appropriate examples and explain what information is helpful for a first conversation.',
      },
      {
        title: 'Ask for the right information',
        text: 'Keep the initial form focused on what your team needs to understand and route the enquiry. Label optional fields, make errors easy to fix and explain what happens after submission. Test it on a small phone and with a keyboard.',
      },
      {
        title: 'Check the complete handoff',
        text: 'Verify that every submission reaches the correct place and that the team knows who follows up. Track form starts and successful delivery to identify friction, while avoiding analytics that collect unnecessary personal data.',
      },
    ],
  },
]
