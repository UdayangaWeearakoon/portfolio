// icons.jsx: maps each tool name to its brand logo, and exports the icons used on links and buttons.
// Used by: skills.jsx, motion.jsx, App.jsx, sections.jsx. Uses: react-icons.

import {
  SiPython, SiLangchain, SiFastapi, SiNextdotjs, SiReact, SiNodedotjs, SiFlutter, SiPostgresql,
  SiMysql, SiSupabase, SiFirebase, SiVercel, SiDocker, SiGit, SiPytest, SiVitest, SiCucumber,
  SiScikitlearn, SiPandas, SiTypescript, SiJavascript, SiKotlin, SiR, SiClaude, SiGooglegemini,
  SiOpenrouter, SiMeta, SiQdrant,
} from 'react-icons/si';
import { FaGithub, FaLinkedin, FaJava, FaAws, FaWhatsapp } from 'react-icons/fa6';
import { TbBrandOpenai } from 'react-icons/tb';

export { FaGithub as GithubIcon, FaLinkedin as LinkedinIcon, FaWhatsapp as WhatsappIcon };

// Names match the skill names in data.jsx; concepts with no logo (like "Tool calling") are left out on purpose
const LOGOS = {
  Python: SiPython, LangChain: SiLangchain, FastAPI: SiFastapi, 'Next.js': SiNextdotjs, React: SiReact,
  'Node.js': SiNodedotjs, Flutter: SiFlutter, PostgreSQL: SiPostgresql, MySQL: SiMysql, Supabase: SiSupabase,
  Firebase: SiFirebase, Vercel: SiVercel, Docker: SiDocker, Git: SiGit, pytest: SiPytest, Vitest: SiVitest,
  'Cucumber (BDD)': SiCucumber, 'scikit-learn': SiScikitlearn, Pandas: SiPandas, TypeScript: SiTypescript,
  JavaScript: SiJavascript, Java: FaJava, Kotlin: SiKotlin, R: SiR, AWS: FaAws, Claude: SiClaude,
  Gemini: SiGooglegemini, OpenRouter: SiOpenrouter, 'Llama 3': SiMeta, Qdrant: SiQdrant, 'GPT-4o': TbBrandOpenai,
};

/** The tool's logo in the current text colour, or nothing when the tool has no logo. */
export const TechIcon = ({ name, size = 16, className = '' }) => {
  const Logo = LOGOS[name];
  if (!Logo) return null;
  return <Logo size={size} className={`shrink-0 ${className}`} aria-hidden="true" />;
};
