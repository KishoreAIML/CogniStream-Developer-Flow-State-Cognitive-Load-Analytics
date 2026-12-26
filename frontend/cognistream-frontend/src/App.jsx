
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

function Header({ activePage, setMobileOpen }) {
  return (
    <header className="bg-white border-b border-gray-200 px-5 md:px-8 py-4">
      <Flex justifyContent="between" alignItems="center">
        <div className="flex items-center gap-3">
          <button
            className="lg:hidden text-gray-600"
            onClick={() => setMobileOpen(true)}
          >
            <RiMenuLine size={24} />
          </button>

          <div>
            <Title>{activePage}</Title>
            <Text>Monitor developer activity and cognitive load</Text>
          </div>
        </div>

        <div className="flex items-center gap-3 md:gap-5">
          <button className="text-gray-500 hover:text-violet-600">
            <RiSearchLine size={21} />
          </button>

          <button className="text-gray-500 hover:text-violet-600">
            <RiNotification3Line size={21} />
          </button>

          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-violet-100 text-violet-700 flex items-center justify-center font-bold">
              KT
            </div>

            <div className="hidden md:block">
              <p className="text-sm font-semibold text-gray-800">
                Kishore Tirumani
              </p>
              <p className="text-xs text-gray-500">
                Team Leader
              </p>
            </div>
          </div>
        </div>
      </Flex>
    </header>
  );
}

// ---------------- KPI CARD ----------------

function MetricCard({ title, value, subtitle, icon: Icon, color }) {
  return (
    <Card className="rounded-xl shadow-sm">
      <Flex justifyContent="between" alignItems="start">
        <div>
          <Text>{title}</Text>
          <Metric className="mt-2">{value}</Metric>

          <div className="flex items-center gap-1 mt-3">
            <RiArrowUpLine className="text-emerald-600" size={15} />
            <Text className="text-emerald-600">{subtitle}</Text>
          </div>
        </div>

        <div
          className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}
        >
          <Icon size={23} />
        </div>
      </Flex>
    </Card>
  );
}

// ---------------- OVERVIEW ----------------

function Overview() {
  return (
    <div className="space-y-6">

      {/* KPI CARDS */}

      <Grid
        numItems={1}
        numItemsSm={2}
        numItemsLg={4}
        className="gap-5"
      >
        <MetricCard
          title="Total Commits"
          value="248"
          subtitle="12% vs last week"
          icon={RiGitCommitLine}
          color="bg-blue-100 text-blue-600"
        />

        <MetricCard
          title="IDE Hours"
          value="42.5h"
          subtitle="8% vs last week"
          icon={RiCodeLine}
          color="bg-violet-100 text-violet-600"
        />

        <MetricCard
          title="Slack Messages"
          value="186"
          subtitle="5% vs last week"
          icon={RiMessage2Line}
          color="bg-amber-100 text-amber-600"
        />

        <MetricCard
          title="Flow Sessions"
          value="12"
          subtitle="10% vs last week"
          icon={RiBrainLine}
          color="bg-emerald-100 text-emerald-600"
        />
      </Grid>

      {/* CHARTS */}

      <Grid numItems={1} numItemsLg={2} className="gap-5">

        <Card className="rounded-xl shadow-sm">
          <Flex justifyContent="between" alignItems="center">
            <div>
              <Title>Developer Activity</Title>
              <Text>Weekly activity across platforms</Text>
            </div>

            <Badge color="blue">This Week</Badge>
          </Flex>

          <BarChart
            className="mt-6 h-72"
            data={activityData}
            index="day"
            categories={["Commits", "Messages", "IDE"]}
            colors={["blue", "violet", "cyan"]}
            yAxisWidth={40}
            showLegend
          />
        </Card>

        <Card className="rounded-xl shadow-sm">
          <Title>Activity Sources</Title>
          <Text>Events collected from different platforms</Text>

          <DonutChart
            className="mt-6 h-72"
            data={sourceData}
            category="events"
            index="name"
            colors={["blue", "violet", "cyan"]}
            showAnimation
          />
        </Card>

      </Grid>

      {/* DEVELOPER TABLE */}

      <Card className="rounded-xl shadow-sm">
        <Flex justifyContent="between" alignItems="center">
          <div>
            <Title>Team Performance</Title>
            <Text>Developer activity overview</Text>
          </div>

          <Badge color="success">4 Members</Badge>
        </Flex>

        <div className="overflow-x-auto mt-5">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b text-gray-500">
                <th className="py-3">Developer</th>
                <th className="py-3">Role</th>
                <th className="py-3">Commits</th>
                <th className="py-3">IDE Hours</th>
                <th className="py-3">Flow Score</th>
              </tr>
            </thead>

            <tbody>
              {developers.map((dev) => (
                <tr key={dev.name} className="border-b last:border-0">
                  <td className="py-4 font-semibold">{dev.name}</td>
                  <td className="py-4 text-gray-500">{dev.role}</td>
                  <td className="py-4">{dev.commits}</td>
                  <td className="py-4">{dev.ideHours}h</td>
                  <td className="py-4 min-w-32">
                    <Flex justifyContent="between">
                      <Text>{dev.flow}%</Text>
                    </Flex>
                    <ProgressBar
                      value={dev.flow}
                      color="violet"
                      className="mt-2"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* FLOW SUMMARY */}

      <Grid numItems={1} numItemsSm={2} className="gap-5">
        <Card className="rounded-xl shadow-sm">
          <Flex alignItems="center" gap={2}>
            <RiBrainLine className="text-violet-600" size={24} />
            <Title>Developer Flow State</Title>
          </Flex>

          <Metric className="mt-4">78%</Metric>
          <Text>Average flow score across the team</Text>

          <ProgressBar
            value={78}
            color="violet"
            className="mt-5"
          />
        </Card>

        <Card className="rounded-xl shadow-sm">
          <Flex alignItems="center" gap={2}>
            <RiTimeLine className="text-blue-600" size={24} />
            <Title>Uninterrupted Coding</Title>
          </Flex>

          <Metric className="mt-4">18.5h</Metric>
          <Text>Total uninterrupted coding time</Text>

          <ProgressBar
            value={74}
            color="blue"
            className="mt-5"
          />
        </Card>
      </Grid>

    </div>
  );
}

// ---------------- OTHER PAGES ----------------

function PlaceholderPage({ title }) {
  return (
    <Card className="rounded-xl shadow-sm">
      <Title>{title}</Title>
      <Text className="mt-2">
        This section will be developed in the next project phase.
      </Text>
      <Badge color="blue" className="mt-4">
        Under Development
      </Badge>
    </Card>
  );
}

// ---------------- MAIN APP ----------------

function App() {
  const [activePage, setActivePage] = useState("Overview");
  const [mobileOpen, setMobileOpen] = useState(false);

  const renderPage = () => {
    switch (activePage) {
      case "Overview":
        return <Overview />;

      case "Developers":
        return <PlaceholderPage title="Developer Analytics" />;

      case "GitHub Activity":
        return <PlaceholderPage title="GitHub Activity" />;

      case "Slack Activity":
        return <PlaceholderPage title="Slack Activity" />;

      case "Flow Analytics":
        return <PlaceholderPage title="Flow-State Analytics" />;

      default:
        return <PlaceholderPage title={activePage} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 lg:flex">

      <Sidebar
        activePage={activePage}
        setActivePage={(page) => {
          setActivePage(page);
          setMobileOpen(false);
        }}
        mobileOpen={mobileOpen}
      />

      <div className="flex-1 min-w-0">
        <Header
          activePage={activePage}
          setMobileOpen={setMobileOpen}
        />

        <main className="p-4 md:p-8 max-w-[1600px] mx-auto">
          {renderPage()}

          <footer className="mt-8 py-5 border-t border-gray-200 text-center">
            <Text>
              ©️ 2026 CogniStream | Developer Flow-State & Cognitive Load Analytics
            </Text>
          </footer>
        </main>
      </div>

    </div>
  );
}

export default App;