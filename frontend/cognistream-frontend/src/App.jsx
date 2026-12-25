
import {
  Card,
  Metric,
  Text,
  Title,
  Grid,
  Flex,
  BarChart,
  DonutChart,
  ProgressBar,
  Badge,
} from "@tremor/react";

import {
  RiDashboardLine,
  RiCodeLine,
  RiGitCommitLine,
  RiMessage2Line,
  RiBrainLine,
  RiSettings3Line,
  RiSearchLine,
  RiNotification3Line,
  RiTimeLine,
  RiArrowUpLine,
  RiMenuLine,
} from "@remixicon/react";

import { useState } from "react";

// ---------------- MOCK DATA ----------------

const activityData = [
  { day: "Mon", Commits: 24, Messages: 35, IDE: 65 },
  { day: "Tue", Commits: 32, Messages: 42, IDE: 78 },
  { day: "Wed", Commits: 18, Messages: 29, IDE: 55 },
  { day: "Thu", Commits: 40, Messages: 51, IDE: 90 },
  { day: "Fri", Commits: 28, Messages: 38, IDE: 72 },
  { day: "Sat", Commits: 15, Messages: 20, IDE: 40 },
  { day: "Sun", Commits: 10, Messages: 16, IDE: 30 },
];

const sourceData = [
  { name: "GitHub", events: 248 },
  { name: "Slack", events: 186 },
  { name: "IDE", events: 425 },
];

const developers = [
  {
    name: "Kishore",
    role: "Data Engineer",
    commits: 48,
    ideHours: 32,
    flow: 85,
  },
  {
    name: "Nitish",
    role: "Frontend Developer",
    commits: 36,
    ideHours: 28,
    flow: 72,
  },
  {
    name: "Khushi",
    role: "Data Analyst",
    commits: 29,
    ideHours: 24,
    flow: 68,
  },
  {
    name: "Durgesh",
    role: "Backend Developer",
    commits: 41,
    ideHours: 30,
    flow: 78,
  },
];

// ---------------- SIDEBAR ----------------

function Sidebar({ activePage, setActivePage, mobileOpen }) {
  const navigation = [
    { name: "Overview", icon: RiDashboardLine },
    { name: "Developers", icon: RiCodeLine },
    { name: "GitHub Activity", icon: RiGitCommitLine },
    { name: "Slack Activity", icon: RiMessage2Line },
    { name: "Flow Analytics", icon: RiBrainLine },
  ];

  return (
    <aside
      className={`${
        mobileOpen ? "flex" : "hidden"
      } lg:flex fixed lg:static inset-y-0 left-0 z-40 w-64 bg-[#111827] text-white flex-col min-h-screen`}
    >
      <div className="px-6 py-7 border-b border-gray-700">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-violet-600 rounded-xl flex items-center justify-center">
            <RiBrainLine size={24} />
          </div>

          <div>
            <h1 className="text-xl font-bold">CogniStream</h1>
            <p className="text-xs text-gray-400">
              Developer Intelligence
            </p>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 flex-1">
        <p className="text-xs uppercase tracking-wider text-gray-500 mb-4 px-3">
          Workspace
        </p>

        <nav className="space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = activePage === item.name;

            return (
              <button
                key={item.name}
                onClick={() => setActivePage(item.name)}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm transition ${
                  active
                    ? "bg-violet-600 text-white"
                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                }`}
              >
                <Icon size={20} />
                {item.name}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-gray-700">
        <button
          onClick={() => setActivePage("Settings")}
          className="flex items-center gap-3 text-gray-400 hover:text-white px-3 py-3 text-sm"
        >
          <RiSettings3Line size={20} />
          Settings
        </button>

        <div className="mt-4 bg-gray-800 rounded-xl p-3">
          <p className="text-sm font-semibold">Team Workspace</p>
          <p className="text-xs text-gray-400 mt-1">
            Group No. 24
          </p>
          <Badge color="success" className="mt-3">
            Active
          </Badge>
        </div>
      </div>
    </aside>
  );
}

// ---------------- HEADER ----------------

