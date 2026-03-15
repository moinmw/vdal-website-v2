import { motion } from "motion/react";
import { LineChart, Line, ResponsiveContainer } from "recharts";
import {
  Database,
  Layers,
  Code2,
  Settings,
  ClipboardList,
  ChevronRight,
  Search,
  ArrowUpDown,
  Play,
  Clock,
  Ban,
  Users,
  Server,
  Cpu,
  HardDrive,
  Gauge,
} from "lucide-react";
import VdalLogo from "../../imports/Group28";

const sidebarItems = [
  { icon: Database, label: "Cluster", active: true },
  { icon: Layers, label: "Catalogs" },
  { icon: Code2, label: "Query", hasArrow: true },
  { icon: Settings, label: "Settings", hasArrow: true },
  { icon: ClipboardList, label: "Auditors Data" },
];

const statCards = [
  { icon: Play, label: "Running Queries", value: "14", accent: "#187BAE" },
  { icon: Clock, label: "Queued Queries", value: "3", accent: "#187BAE" },
  { icon: Ban, label: "Blocked Queries", value: "1", accent: "#187BAE" },
  { icon: Users, label: "Active Workers", value: "8", accent: "#187BAE" },
];

const bottomStats = [
  { icon: Gauge, label: "Workers Parallelism", value: "3.72" },
  { icon: HardDrive, label: "Reserved Memory", value: "12.8 GB" },
  { icon: Cpu, label: "Runnable Drivers", value: "6.41" },
];

const rowsSparkData = [
  { v: 18200 }, { v: 19400 }, { v: 17800 }, { v: 21300 }, { v: 20100 }, { v: 22600 }, { v: 21800 }, { v: 23500 }, { v: 22900 }, { v: 24817 },
];

const bytesSparkData = [
  { v: 0.9 }, { v: 1.1 }, { v: 0.85 }, { v: 1.25 }, { v: 1.0 }, { v: 1.32 }, { v: 1.18 }, { v: 1.4 }, { v: 1.35 }, { v: 1.48 },
];

const bottomSparkData: { v: number }[][] = [
  [{ v: 3.1 }, { v: 3.4 }, { v: 3.0 }, { v: 3.6 }, { v: 3.3 }, { v: 3.5 }, { v: 3.8 }, { v: 3.4 }, { v: 3.6 }, { v: 3.72 }],
  [{ v: 10.2 }, { v: 11.0 }, { v: 10.8 }, { v: 11.5 }, { v: 12.0 }, { v: 11.8 }, { v: 12.3 }, { v: 12.5 }, { v: 12.6 }, { v: 12.8 }],
  [{ v: 5.2 }, { v: 5.8 }, { v: 5.5 }, { v: 6.0 }, { v: 5.9 }, { v: 6.2 }, { v: 6.5 }, { v: 6.3 }, { v: 6.4 }, { v: 6.41 }],
];

const tableData = [
  { nodeId: "coordinator1", ip: "192-168-0-110.ip", procs: 4, cpu: 18.42, memory: "1.87/8.00 GB", uptime: "14.3h" },
  { nodeId: "trino-worker1", ip: "192-168-0-129.ip", procs: 8, cpu: 42.67, memory: "3.21/8.00 GB", uptime: "14.3h" },
  { nodeId: "trino-worker2", ip: "192-168-0-130.ip", procs: 8, cpu: 37.15, memory: "2.94/8.00 GB", uptime: "14.3h" },
  { nodeId: "trino-worker3", ip: "192-168-0-131.ip", procs: 8, cpu: 29.83, memory: "2.56/8.00 GB", uptime: "12.1h" },
  { nodeId: "trino-worker4", ip: "192-168-0-132.ip", procs: 4, cpu: 11.26, memory: "1.43/8.00 GB", uptime: "12.1h" },
];

export function VdalDashboard() {
  return (
    <div
      className="w-full bg-white rounded-xl overflow-hidden flex font-['DM_Sans',sans-serif] text-[#181d27] select-none"
      style={{ fontSize: 12, minHeight: 460 }}
    >
      {/* Sidebar */}
      <div className="w-[170px] bg-white flex flex-col shrink-0 border-r border-[#f0f0f0]">
        {/* Logo */}
        <div className="px-4 pt-5 pb-3 flex items-center gap-2.5">
          <div className="w-[62px] h-[23px] relative shrink-0" style={{ overflow: 'hidden' }}>
            <div className="absolute top-0 left-0 origin-top-left" style={{ width: 98.53, height: 37, transform: 'scale(0.63)' }}>
              <VdalLogo />
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="px-3 mb-3">
          <div className="flex items-center gap-2 px-2.5 py-[5px] rounded-lg border border-[#eeeff2] bg-[#fafafa] text-[#b0b7c3]">
            <Search size={12} strokeWidth={1.8} />
            <span className="text-[10px]">Search...</span>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 flex flex-col gap-[1px] px-2.5">
          <p className="text-[8px] text-[#b0b7c3] uppercase tracking-[0.8px] font-medium px-2.5 mb-1.5">
            Menu
          </p>
          {sidebarItems.map((item) => (
            <div
              key={item.label}
              className={`flex items-center gap-2 px-2.5 py-[7px] rounded-lg cursor-pointer transition-all duration-200 ${
                item.active
                  ? "bg-[#f0f8fc] text-[#187BAE] font-medium"
                  : "text-[#667085] hover:bg-[#f8f9fb] hover:text-[#344054]"
              }`}
            >
              <item.icon size={14} strokeWidth={1.7} />
              <span className="flex-1 text-[11px]">{item.label}</span>
              {item.hasArrow && <ChevronRight size={10} className="opacity-40" />}
              {item.active && (
                null
              )}
            </div>
          ))}
        </nav>

        {/* User */}
        <div className="px-3 py-3 border-t border-[#f0f0f0] mt-auto flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#187BAE] to-[#13628b] flex items-center justify-center text-white text-[10px] font-bold shadow-sm">
            DA
          </div>
          <div className="leading-tight flex-1">
            <p className="text-[10px] font-semibold text-[#181d27]">dalweb</p>
            <p className="text-[9px] text-[#98a2b3]">client_admin</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 bg-[#f8f9fb] p-5 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35 }}
          >
            <h2 className="font-['Host_Grotesk',sans-serif] font-semibold text-[18px] text-[#181d27] leading-none">
              Cluster
            </h2>
            <p className="text-[10px] text-[#98a2b3] mt-1">Overview of your cluster nodes and query performance</p>
          </motion.div>
          <motion.div
            className="flex items-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
          >
            <span className="flex items-center gap-1.5 px-2.5 py-[4px] rounded-md border border-[#e4e7ec] bg-white text-[10px] text-[#344054] font-medium">
              <Server size={11} className="text-[#98a2b3]" />
              5 Nodes
            </span>
            <span className="flex items-center gap-1.5 px-2.5 py-[4px] rounded-md bg-[#ecfdf3] text-[10px] text-[#079455] font-medium">
              <span className="w-[5px] h-[5px] rounded-full bg-[#079455] shadow-[0_0_4px_rgba(7,148,85,0.4)]" />
              Healthy
            </span>
          </motion.div>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-4 gap-3 mb-4">
          {statCards.map((card, i) => (
            <motion.div
              key={card.label}
              className="bg-white rounded-lg border border-[#eeeff2] p-3.5 flex items-start gap-3 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, duration: 0.35 }}
            >
              <div
                className="w-8 h-8 rounded-md flex items-center justify-center shrink-0"
                style={{ backgroundColor: card.accent + "10" }}
              >
                <card.icon size={15} style={{ color: card.accent }} strokeWidth={1.8} />
              </div>
              <div>
                <p className="text-[9px] text-[#98a2b3] mb-1 leading-none">{card.label}</p>
                <p className="text-[22px] font-bold leading-none text-[#181d27]">
                  {card.value}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Middle Row: Rows/Sec · Bytes/Sec · Version */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          {/* Rows/Sec */}
          <motion.div
            className="bg-white rounded-lg border border-[#eeeff2] p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
          >
            <div className="flex items-center justify-between mb-2">
              <p className="text-[10px] font-semibold text-[#344054]">Rows/Sec</p>
              <span className="text-[8px] text-[#98a2b3] bg-[#f5f5f5] px-1.5 py-[2px] rounded">Live</span>
            </div>
            <p className="text-[26px] font-bold text-[#181d27] leading-none mb-2">24,817</p>
            <div className="h-[30px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={rowsSparkData} margin={{ top: 2, right: 2, bottom: 2, left: 2 }}>
                  <defs>
                    <linearGradient id="rowsLineGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#187BAE" />
                      <stop offset="100%" stopColor="#5ab8de" />
                    </linearGradient>
                  </defs>
                  <Line type="monotone" dataKey="v" stroke="url(#rowsLineGrad)" strokeWidth={1.5} dot={false} isAnimationActive={true} animationDuration={1200} animationEasing="ease-out" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Bytes/Sec */}
          <motion.div
            className="bg-white rounded-lg border border-[#eeeff2] p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center justify-between mb-2">
              <p className="text-[10px] font-semibold text-[#344054]">Bytes/Sec</p>
              <span className="text-[8px] text-[#98a2b3] bg-[#f5f5f5] px-1.5 py-[2px] rounded">Live</span>
            </div>
            <p className="text-[26px] font-bold text-[#181d27] leading-none mb-2">1.48 MB</p>
            <div className="h-[30px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={bytesSparkData} margin={{ top: 2, right: 2, bottom: 2, left: 2 }}>
                  <defs>
                    <linearGradient id="bytesLineGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#187BAE" />
                      <stop offset="100%" stopColor="#5ab8de" />
                    </linearGradient>
                  </defs>
                  <Line type="monotone" dataKey="v" stroke="url(#bytesLineGrad)" strokeWidth={1.5} dot={false} isAnimationActive={true} animationDuration={1200} animationEasing="ease-out" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Version Details */}
          <motion.div
            className="bg-white rounded-lg border border-[#eeeff2] p-4 overflow-hidden relative shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
          >
            <p className="text-[10px] font-semibold text-[#344054] mb-3 relative">Version Details</p>
            <div className="grid grid-cols-3 gap-2 relative">
              <div>
                <p className="text-[8px] text-[#98a2b3] mb-[2px]">Version</p>
                <p className="text-[14px] font-bold text-[#181d27] leading-none">436</p>
              </div>
              <div>
                <p className="text-[8px] text-[#98a2b3] mb-[2px]">Cluster</p>
                <p className="text-[11px] font-semibold text-[#181d27] leading-tight">production</p>
              </div>
              <div>
                <p className="text-[8px] text-[#98a2b3] mb-[2px]">Uptime</p>
                <p className="text-[14px] font-bold text-[#181d27] leading-none flex items-center gap-1">
                  <span className="w-[5px] h-[5px] rounded-full bg-[#079455] inline-block shadow-[0_0_4px_rgba(7,148,85,0.3)]" />
                  2.67h
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Stats */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          {bottomStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="bg-white rounded-lg border border-[#eeeff2] p-3.5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.05 }}
            >
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-md bg-[#187BAE]/8 flex items-center justify-center shrink-0">
                  <stat.icon size={14} className="text-[#187BAE]" strokeWidth={1.6} />
                </div>
                <div className="flex-1">
                  <p className="text-[9px] text-[#98a2b3] mb-1 leading-none">{stat.label}</p>
                  <p className="text-[20px] font-bold text-[#181d27] leading-none">{stat.value}</p>
                </div>
              </div>
              <div className="h-[24px] w-full mt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={bottomSparkData[i]} margin={{ top: 2, right: 2, bottom: 2, left: 2 }}>
                    <defs>
                      <linearGradient id={`bottomLineGrad${i}`} x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#187BAE" />
                        <stop offset="100%" stopColor="#5ab8de" />
                      </linearGradient>
                    </defs>
                    <Line type="monotone" dataKey="v" stroke={`url(#bottomLineGrad${i})`} strokeWidth={1.5} dot={false} isAnimationActive={true} animationDuration={1200} animationEasing="ease-out" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Table */}
        <motion.div
          className="bg-white rounded-lg border border-[#eeeff2] overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
        >
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#f0f0f0]">
            <p className="text-[10px] font-semibold text-[#344054]">Node Details</p>
            <span className="text-[9px] text-[#98a2b3]">{tableData.length} nodes</span>
          </div>
          <table className="w-full text-[10px]">
            <thead>
              <tr className="border-b border-[#f0f0f0] text-[#98a2b3] bg-[#fafafa]">
                <th className="text-left py-2 px-4 font-medium">
                  <span className="flex items-center gap-1">
                    Node Id <ArrowUpDown size={8} />
                  </span>
                </th>
                <th className="text-left py-2 px-4 font-medium">IP Address</th>
                <th className="text-center py-2 px-4 font-medium">Processors</th>
                <th className="text-center py-2 px-4 font-medium">CPU %</th>
                <th className="text-right py-2 px-4 font-medium">Memory</th>
                <th className="text-right py-2 px-4 font-medium">Uptime</th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((row) => (
                <tr
                  key={row.nodeId}
                  className="border-b border-[#f5f5f5] last:border-b-0 hover:bg-[#fafbfc] transition-colors"
                >
                  <td className="py-2.5 px-4">
                    <span className="text-[#187BAE] font-medium cursor-pointer hover:underline">
                      {row.nodeId}
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-[#667085]">{row.ip}</td>
                  <td className="py-2.5 px-4 text-center text-[#667085]">{row.procs}</td>
                  <td className="py-2.5 px-4 text-center">
                    <span className="inline-flex items-center gap-1 px-1.5 py-[1px] rounded bg-[#ecfdf3] text-[#079455] text-[9px] font-medium">
                      {row.cpu}%
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-right text-[#667085]">{row.memory}</td>
                  <td className="py-2.5 px-4 text-right text-[#667085]">{row.uptime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </div>
  );
}