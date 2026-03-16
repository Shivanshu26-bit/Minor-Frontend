import axios from 'axios';

const USE_MOCK = true;

// --- DOMAIN KNOWLEDGE BASE ---
interface KBEntry {
  explanation: string;
  example: string;
  code: string;
  tip: string;
}

const KnowledgeBase: Record<string, Record<string, KBEntry>> = {
  'Java': {
    'oop': {
      explanation: "Object-Oriented Programming (OOP) in Java is a paradigm where programs are organized around objects rather than logic/functions. It's the backbone of enterprise Java.",
      example: "Modeling a 'Bank' system where 'Customer' and 'Account' are objects.",
      code: "public class Account {\n  private double balance;\n  public void deposit(double amount) { balance += amount; }\n}",
      tip: "Use the 'Final' keyword for constants to prevent accidental modification."
    },
    'backend': {
      explanation: "Java is a heavyweight champion of backend development, powering large-scale systems with the Spring Boot framework.",
      example: "Setting up a high-concurrency order processing system.",
      code: "@SpringBootApplication\npublic class OrderSystem { /* Java Backend Logic */ }",
      tip: "Focus on learning Spring Boot after mastering Core Java for backend roles."
    }
  },
  'React': {
    'hooks': {
      explanation: "Hooks are the modern way to manage state and lifecycle in React functional components.",
      example: "Tracking if a user is logged in using useState.",
      code: "const [isLoggedIn, setIsLoggedIn] = useState(false);",
      tip: "Avoid calling Hooks inside loops or conditions; always call them at the top level."
    },
    'frontend': {
      explanation: "React is a powerful library for building interactive user interfaces via reusable components.",
      example: "Creating a modular 'Dashboard' with separate 'Sidebar' and 'Chart' components.",
      code: "const Dashboard = () => (\n  <div><Sidebar /><MainChart /></div>\n);",
      tip: "Modularize your UI into the smallest possible reusable pieces."
    }
  },
  // ... other domains would be similarly expanded in a real-world scenario
};

// --- LEARNING PATH DATA ---
const LearningPaths: Record<string, { step: string, desc: string }[]> = {
  'frontend': [
    { step: "1. HTML Fundamentals", desc: "Building the skeletal structure of the web with semantic tags." },
    { step: "2. CSS Styling", desc: "Mastering the design and visual layout of web elements." },
    { step: "3. Flexbox & Grid", desc: "Implementing modern, efficient layout systems." },
    { step: "4. Responsive Design", desc: "Ensuring your UI looks great on mobile, tablet, and desktop." },
    { step: "5. JavaScript Basics", desc: "Adding interactivity and logic to your frontend." },
    { step: "6. DOM Manipulation", desc: "Dynamically changing HTML content through code." },
    { step: "7. React Framework", desc: "Scaling your development with reusable component architectures." },
    { step: "8. API Integration", desc: "Connecting your UI to external data sources." },
    { step: "9. Performance Optimization", desc: "Making your apps blazing fast for the user." }
  ],
  'backend': [
    { step: "1. Server Basics", desc: "Understanding how requests and responses work." },
    { step: "2. Database Schema", desc: "Designing how data is stored and related." },
    { step: "3. API Design", desc: "Creating standard endpoints for data exchange (REST/GraphQL)." },
    { step: "4. Authentication", desc: "Securing your system with JWT or Sessions." },
    { step: "5. Middleware", desc: "Handling cross-cutting concerns like logging or validation." }
  ]
};

const SkillRecommendations: Record<string, string[]> = {
  'frontend': ["JavaScript", "React", "Git", "Framer Motion", "Tailwind CSS"],
  'backend': ["APIs", "PostgreSQL", "MongoDB", "Docker", "Authentication"],
  'data': ["Python", "SQL", "Tableau", "Machine Learning", "BigQuery"]
};

// --- ROADMAP TEMPLATES ---
const roadmapTemplates: Record<string, string[]> = {
  'Java': ["Core Syntax", "OOP & Classes", "Collections framework", "Exception Handling", "JVM & Multithreading", "Spring Boot Basics", "REST APIs with Spring"],
  'Python': ["Basic Syntax", "Data Structures", "Functions & Decorators", "File I/O & Modules", "NumPy & Pandas", "Web Scraping", "Django/Flask Web Frameworks"],
  'SQL': ["Relational Theory", "DML (Insert/Update)", "DQL (Select/Where)", "Joins & Subqueries", "Aggregations", "Views & Procedures", "Query Optimization"],
  'React': ["ES6+ Refresher", "JSX & Components", "Props & State", "Hooks Deep Dive", "Routing & Navigation", "Context API", "React Query/Redux"],
  'Node.js': ["Environment & REPL", "CommonJS/ESM Modules", "Event Loop & Buffer", "File System API", "Express.js Routing", "MongoDB Integration", "JWT Security"],
  'MongoDB': ["NoSQL Paradigm", "Document CRUD", "Indexing Strategies", "Aggregation Pipeline", "Transactions", "Schema Design Patterns", "Scaling & Replication"]
};

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  getRoadmap: async (language: string, level: string, goal: string) => {
    if (USE_MOCK) {
      await delay(1500);
      const units = roadmapTemplates[language] || roadmapTemplates['Python'];
      
      const dynamicUnits = units.map((title, index) => ({
        id: index + 1,
        title: index > 3 ? `${title} for ${goal}` : title,
        topics: [`Theory of ${title}`, `Practical ${title}`, `${title} Implementation`],
        status: index === 0 ? "completed" : index === 1 ? "active" : "locked"
      }));

      return {
        title: `${language} Roadmap: ${goal} (${level})`,
        units: dynamicUnits
      };
    }
    const res = await axios.post('/api/roadmap', { language, level, goal });
    return res.data;
  },

  sendChat: async (message: string, language: string) => {
    if (USE_MOCK) {
      await delay(1000);
      const msg = message.toLowerCase();
      const domainKB = KnowledgeBase[language] || {};
      
      let explanation = "";
      let example = "";
      let code = "";
      let tip = "";
      let recommendations: string[] = [];

      // Logic Rule: Intent Matching (Frontend/Backend mismatch)
      if (msg.includes('frontend') && (language === 'Java' || language === 'Node.js' || language === 'MongoDB')) {
        explanation = `As your Code Buddy, I should clarify: ${language} is primarily a **Backend** technology. While it powers the data, for the **Frontend** (what users see), I highly recommend learning HTML, CSS, and React.`;
        example = "Java handles the 'Login Logic', while React builds the 'Login Form'.";
        tip = "Start with our 'React' domain if you want to focus on UI development.";
        recommendations = SkillRecommendations['frontend'];
      } 
      // Logic Rule: Learning Path Generation
      else if (msg.includes('learn') || msg.includes('path') || msg.includes('roadmap')) {
        const pathType = (msg.includes('frontend') || language === 'React' || language === 'HTML') ? 'frontend' : 'backend';
        const pathData = LearningPaths[pathType];
        explanation = `I've put together a comprehensive **${pathType.toUpperCase()} learning path** to take you from beginner to advanced. Here's your journey: \n\n` + 
                      pathData.map(p => `**${p.step}**: ${p.desc}`).join('\n');
        example = "Start by building small static projects (HTML/CSS) before moving to dynamic frameworks (React).";
        tip = "Don't rush! Mastering the fundamentals of JavaScript is key to being a great Frontend dev.";
        recommendations = SkillRecommendations[pathType];
      }
      // Logic Rule: Tech Specific answering
      else {
        const entryKey = Object.keys(domainKB).find(key => msg.includes(key));
        const entry = entryKey ? domainKB[entryKey] : null;

        if (entry) {
          explanation = entry.explanation;
          example = entry.example;
          code = entry.code;
          tip = entry.tip;
        } else {
          explanation = `I'm happy to help you with ${language}! Whether it's coding examples, project ideas, or complex concepts, just let me know what's on your mind.`;
          example = `Ask me "What is OOP in ${language}?" or "Tell me about ${language} best practices."`;
          tip = "Try to be specific about the technical concept you are stuck on!";
        }
      }

      // Skill Recommendation Engine suffix
      let suffix = "";
      if (recommendations.length > 0) {
        suffix = `\n\n### Recommended Next Skills\nBased on your interest, I also suggest checking out: **${recommendations.join(', ')}**.`;
      }

      const responseText = `### Explanation\n${explanation}\n\n### Example\n${example}\n\n${code ? `### Code\n\`\`\`${language.toLowerCase().includes('react') ? 'javascript' : language.toLowerCase()}\n${code}\n\`\`\`\n\n` : ''}### Tip\n${tip}${suffix}`;
      
      return { reply: responseText };
    }
    const res = await axios.post('/api/chat', { message, language });
    return res.data;
  },

  getQuiz: async (unitTopics: string[], language: string) => {
    if (USE_MOCK) {
      await delay(1200);
      return {
        questions: [
          { id: 1, text: `How does the ${language} ecosystem handle large scale applications?`, answer: "Modularity and specialized frameworks." },
          { id: 2, text: `What is the most important best practice in ${language} development?`, answer: "Clean code and consistent formatting." }
        ]
      };
    }
    const res = await axios.post('/api/quiz', { unit_topics: unitTopics, language });
    return res.data;
  }
};
