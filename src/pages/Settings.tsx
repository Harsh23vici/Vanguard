import { useState } from "react";
import { motion } from "framer-motion";
import Panel from "../components/Panel";
import { settingsGroups } from "../lib/mockData";
import { useLocalStorage, fakeLatency } from "../hooks/useLocalStorage";
import { useToast } from "../context/ToastContext";

function Toggle({ storageKey, defaultOn = true }: { storageKey: string; defaultOn?: boolean }) {
  const [on, setOn] = useLocalStorage(storageKey, defaultOn);
  const [saving, setSaving] = useState(false);
  const showToast = useToast();

  const handleClick = async () => {
    const next = !on;
    setOn(next);
    setSaving(true);
    await fakeLatency(300, 600);
    setSaving(false);
    showToast(next ? "Enabled" : "Disabled");
  };

  return (
    <button
      aria-label={storageKey}
      onClick={handleClick}
      disabled={saving}
      className={`relative h-6 w-11 border transition-colors disabled:opacity-60 ${
        on ? "border-white bg-white/20" : "border-white/20 bg-transparent"
      }`}
    >
      <span className={`absolute top-1 h-3.5 w-3.5 bg-white transition-all ${on ? "left-6" : "left-1"}`} />
    </button>
  );
}

export default function Settings() {
  return (
    <div className="pt-32 pb-32">
      <div className="mx-auto max-w-4xl px-6">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-podium text-4xl uppercase tracking-tight text-white"
        >
          Settings
        </motion.h1>

        <div className="mt-10 space-y-8">
          {settingsGroups.map((g) => (
            <Panel key={g.title} className="p-6">
              <h2 className="font-inter text-xs uppercase tracking-widest text-white/60">{g.title}</h2>
              <div className="mt-4 divide-y divide-white/10">
                {g.rows.map((r) => (
                  <div key={r} className="flex items-center justify-between py-3.5">
                    <span className="font-inter text-sm text-white/70">{r}</span>
                    <Toggle storageKey={`settings:${g.title}:${r}`} defaultOn={true} />
                  </div>
                ))}
              </div>
            </Panel>
          ))}
        </div>
      </div>
    </div>
  );
}
