"use client";
import { useState } from "react";
import { Check, Circle, Eye, EyeOff } from "lucide-react";

export default function PasswordField({
  showRules = false,
  autoComplete,
}: {
  showRules?: boolean;
  autoComplete: string;
}) {
  const [value, setValue] = useState("");
  const [show, setShow] = useState(false);
  const rules = [
    { ok: value.length >= 6, label: "At least 6 characters" },
    { ok: /[A-Z]/.test(value), label: "One uppercase letter" },
    { ok: /[a-z]/.test(value), label: "One lowercase letter" },
  ];

  return (
    <div>
      <label htmlFor="password" className="mb-1.5 block font-medium">
        Password
      </label>
      <div className="relative">
        <input
          id="password"
          name="password"
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          required
          autoComplete={autoComplete}
          className="field pr-11"
        />
        <button
          type="button"
          onClick={() => setShow(!show)}
          aria-label={show ? "Hide password" : "Show password"}
          className="absolute right-1.5 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center text-muted hover:text-ink"
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
      {showRules && (
        <ul className="mt-2 space-y-1 text-sm">
          {rules.map((r) => (
            <li
              key={r.label}
              className={`flex items-center gap-2 ${r.ok ? "text-general" : "text-muted"}`}
            >
              {r.ok ? <Check size={14} /> : <Circle size={14} />}
              {r.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
