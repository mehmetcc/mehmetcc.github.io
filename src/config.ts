// Central configuration for all text content and magic numbers
export const config = {
  // Site metadata
  site: {
    title: "Works on My Machine",
    description:
      "A blog where I post about algorithms, computer science, functional programming, and some other random things.",
    url: "https://mehmetcan.io",
  },

  // Pagination
  pagination: {
    postsPerPage: 5,
  },

  // Header
  header: {
    title: "Works on My Machine",
  },

  // Footer
  footer: {
    copyright: "© 2026 Mehmet Can Altuntaş.",
    license: {
      text: "CC BY-NC-ND 4.0",
      url: "https://creativecommons.org/licenses/by-nc-nd/4.0/",
    },
  },

  // Theme toggle
  theme: {
    toggleLabel: "Toggle dark mode",
    lightLabel: "Switch to dark mode",
    darkLabel: "Switch to light mode",
  },

  // Notes (short personal notes)
  notes: {
    title: "Notes",
    description:
      "Short notes to myself: fixes, configs, and things I don't want to relearn.",
    empty: "No notes yet.",
  },

  // Now page
  now: {
    title: "Now",
    description: "What I'm up to right now.",
    lastUpdated: "2026-12-13",
    sections: [
      {
        heading: "Building",
        items: ["Adding Notes and a now page to the blog."],
      },
    ],
  },

  // Navigation labels
  navigation: {
    previous: "Previous",
    next: "Next",
    readMore: "Read more",
    returnBack: "Return back",
    now: "Now",
  },
};
