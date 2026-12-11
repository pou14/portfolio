import type { IconType } from "react-icons";
import { FaCode, FaDatabase, FaTerminal, FaShieldAlt, FaBug, FaSearch, FaNetworkWired, FaLock, FaCloud, FaServer, FaRobot, FaClipboardCheck, FaExchangeAlt, FaCogs } from "react-icons/fa";
import { SiCplusplus, SiPython, SiOpenjdk, SiTypescript, SiJavascript, SiMysql, SiSharp, SiGnubash, SiPhp, SiHtml5, SiBurpsuite, SiWireshark, SiArm, SiLinux, SiVmware, SiGit, SiReact, SiNextdotjs, SiFlask, SiSpringboot, SiPostgresql } from "react-icons/si";

const icons: Record<string, IconType> = {
  "C/C++": SiCplusplus, Python: SiPython, Java: SiOpenjdk, TypeScript: SiTypescript,
  JavaScript: SiJavascript, SQL: SiMysql, Assembly: FaCode, "C#": SiSharp,
  "Shell scripting": SiGnubash, PHP: SiPhp, "HTML/CSS": SiHtml5,
  Ghidra: FaBug, GDB: FaBug, "Burp Suite": SiBurpsuite, Nmap: FaSearch,
  ProcMon: FaSearch, Wireshark: SiWireshark, ARM64: SiArm, RBAC: FaLock,
  "NIST 800-53": FaClipboardCheck, MCP: FaRobot, Zscaler: FaShieldAlt,
  Axonius: FaServer, "ServiceNow CMDB": FaDatabase, "Vendor risk": FaClipboardCheck,
  "AI governance": FaRobot, "Cloud security": FaCloud, "Firewall security": FaShieldAlt,
  Linux: SiLinux, "TCP/IP": FaNetworkWired, Winsock: FaNetworkWired, VMware: SiVmware,
  Git: SiGit, React: SiReact, "Next.js": SiNextdotjs, Flask: SiFlask,
  "Spring Boot": SiSpringboot, REST: FaExchangeAlt, PostgreSQL: SiPostgresql,
};

export default function SkillTag({ name }: { name: string }) {
  const Icon = icons[name] ?? FaCogs;
  return <span data-skill={name}><Icon aria-hidden="true" focusable="false" />{name}</span>;
}
