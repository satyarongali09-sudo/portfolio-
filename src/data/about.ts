export interface InterestTopic {
  id: string;
  title: string;
  description: string;
}

export const ABOUT_CONTENT = {
  identity: {
    name: "Satya",
    roleLine:
      "Computer Science Student | AI-Assisted Software Developer | Independent Product Builder",
    university: "Computer Science student at GITAM",
    paragraphs: [
      "I'm a Computer Science student at GITAM with a strong interest in software development, AI-powered workflows, and product building.",
      "I'm someone who learns by doing. Rather than limiting myself to tutorials and theory, I enjoy exploring ideas, understanding technologies, and turning concepts into functional software.",
      "I'm particularly interested in the intersection of technology, creativity, and real-world problem-solving.",
    ],
  },
  story: {
    heading: "From Curiosity to Creation",
    paragraphs: [
      "My journey into software development is driven by curiosity. I've always been interested in understanding how things work, how ideas become products, and how technology can solve everyday problems.",
      "As I explored software development, I realised that the best way to understand technology was to build something myself. That mindset pushed me beyond classroom learning.",
      "I started exploring modern development tools, experimenting with technologies, understanding application architecture, and developing complete software products independently.",
      "Today, I've worked on 11 projects, including 4 major projects. Each project has taught me something different — from understanding user problems and designing interfaces to application architecture, databases, debugging, testing, and deployment.",
      "I'm still learning, but I no longer want to be someone who only talks about ideas. I want to be someone who can turn them into working products.",
    ],
  },
  howIBuild: {
    heading: "Learn. Build. Break. Improve.",
    intro: "I enjoy taking ownership of the complete development process.",
    steps: [
      "Understanding the problem before building.",
      "Researching and selecting suitable technologies.",
      "Planning application structure and architecture.",
      "Designing and implementing interfaces.",
      "Working with databases, APIs, and backend systems.",
      "Using AI coding agents to accelerate development.",
      "Reviewing generated code and understanding the implementation.",
      "Testing, debugging, and improving the final product.",
    ],
    closing: [
      "I independently drive my projects from idea to implementation.",
      "AI tools are part of my development workflow, but understanding the software, making decisions, and taking responsibility for the result remain my priorities.",
    ],
  },
  interests: {
    intro: "I don't want to limit my curiosity to programming alone.",
    items: [
      {
        id: "tech-ai",
        title: "Technology & AI",
        description:
          "Exploring software development, AI tools, emerging technologies, and new ways to build products.",
      },
      {
        id: "products-business",
        title: "Products & Business",
        description:
          "Understanding how products work, why people use them, how businesses grow, and how technology creates value.",
      },
      {
        id: "human-behaviour",
        title: "Human Behaviour & Psychology",
        description:
          "Understanding how people think, communicate, make decisions, and interact with products.",
      },
      {
        id: "cinema",
        title: "Cinema & Storytelling",
        description:
          "I genuinely love cinema. I'm interested in storytelling, creative expression, and the way films communicate ideas and emotions.",
      },
      {
        id: "travel",
        title: "Travel & Experiences",
        description:
          "Exploring different places, cultures, perspectives, and experiences.",
      },
    ] as InterestTopic[],
  },
  direction: {
    heading: "Still Learning. Always Building.",
    paragraphs: [
      "Right now, my primary goal is to grow as a software developer. I want to gain practical industry experience, work with talented people, understand professional engineering practices, and become better at building reliable software.",
      "I'm particularly interested in internship opportunities where I can contribute, learn from experienced developers, collaborate with teams, and take on meaningful challenges.",
      "In the long run, I want to combine technology, product thinking, and business understanding to create products of my own.",
      "I'm not in a hurry to define exactly where that journey ends. For now, I'm focused on becoming better at what I do and building things worth exploring.",
    ],
  },
  personality: {
    tagline: "Curious by nature. Independent in execution. Always learning.",
    paragraphs: [
      "I enjoy understanding things deeply, thinking through ideas, and working on challenges that interest me.",
      "I value meaningful conversations, genuine connections, creativity, and continuous improvement.",
      "I may be quiet when entering a new environment, but I'm always interested in learning from the people and experiences around me.",
    ],
  },
} as const;
