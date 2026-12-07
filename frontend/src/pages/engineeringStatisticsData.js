import {
  BrainCircuit,
  Code2,
  FolderCode,
  Layers,
  MessageSquareText,
  Network,
  Server,
  Trophy,
} from "lucide-react";

export const engineeringStatisticsData = {
  cards: [
    {
      id: "major-projects",
      value: 5,
      suffix: "+",
      label: "Major Projects",
      description: "Web applications, AI platforms and engineering experiments.",
      icon: FolderCode,
      destination: "04",
    },
    {
      id: "core-technologies",
      value: 6,
      suffix: "+",
      label: "Core Technologies",
      description: "Technologies used across my engineering projects.",
      icon: Layers,
      destination: "08",
    },
    {
      id: "hackathon-finalist",
      value: "Finalist",
      label: "Infosys Global Hackathon 2025",
      description: "Top 3 State Level | Top 33 All India.",
      icon: Trophy,
      destination: "07",
    },
    {
      id: "clusterx",
      value: 4,
      suffix: " PCs",
      label: "ClusterX",
      description: "Exploring multi-PC GPU computing and distributed workloads.",
      icon: Network,
      destination: "03",
    },
  ],
  focusAreas: [
    { id: "full-stack", label: "Full-Stack Development", icon: Code2 },
    { id: "ai-ml", label: "Artificial Intelligence & Machine Learning", icon: BrainCircuit },
    { id: "language-models", label: "Language Model Research", icon: MessageSquareText },
    { id: "distributed-computing", label: "Distributed Computing", icon: Server },
  ],
  journey: [
    "Web Development",
    "Full-Stack Engineering",
    "AI-Powered Applications",
    "Language Model Experiments",
    "Local AI & Linux",
    "Distributed GPU Computing",
  ],
};
