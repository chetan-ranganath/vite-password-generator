import { useState, useCallback } from "react";
import "./App.css";
import { useTheme } from "./hooks/useTheme";
import { usePassword } from "./hooks/usePassword";
import { Toggle } from "./components/Toggle";
import {
  SunIcon,
  MoonIcon,
  EyeIcon,
  EyeOffIcon,
  CopyIcon,
  CheckIcon,
  RefreshIcon,
} from "./components/Icons";

/**
 * Main Password Generator Application
 */
function App() {
  const { theme, toggleTheme } = useTheme();
  const {
    password,
    options,
    setLength,
    toggleNumbers,
    toggleSpecial,
    toggleMixed,
    refreshPassword,
  } = usePassword();

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("Copied to clipboard!");

  const handleCopy = useCallback(async () => {
    try {
      // Check clipboard permission first
      const permission = await navigator.permissions.query({
        name: "clipboard-write" as PermissionName,
      });

      if (permission.state === "denied") {
        setToastMessage(
          "Clipboard access denied. Please enable it in browser settings."
        );
        setShowToast(true);
        setTimeout(() => {
          setShowToast(false);
        }, 3000);
        return;
      }

      await navigator.clipboard.writeText(password);
      setToastMessage("Copied to clipboard!");
      setIsCopied(true);
      setShowToast(true);

      setTimeout(() => {
        setIsCopied(false);
      }, 2000);

      setTimeout(() => {
        setShowToast(false);
      }, 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
      setToastMessage("Failed to copy. Please try again.");
      setShowToast(true);
      setTimeout(() => {
        setShowToast(false);
      }, 2000);
    }
  }, [password]);

  const handleToggleVisibility = useCallback(() => {
    setIsPasswordVisible((prev) => !prev);
  }, []);

  const handleLengthChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setLength(parseInt(e.target.value, 10));
    },
    [setLength]
  );

  return (
    <div className="container">
      <header>
        <h1>Password Generator</h1>
        <button
          className="icon-btn"
          onClick={toggleTheme}
          aria-label={
            theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
          }
        >
          {theme === "dark" ? <SunIcon /> : <MoonIcon />}
        </button>
      </header>

      <main>
        <div className="password-display">
          <input
            type={isPasswordVisible ? "text" : "password"}
            className="password-input"
            value={password}
            readOnly
            aria-label="Generated password"
          />
          <div className="password-actions">
            <button
              className="icon-btn"
              onClick={handleToggleVisibility}
              aria-label={isPasswordVisible ? "Hide password" : "Show password"}
            >
              {isPasswordVisible ? <EyeIcon /> : <EyeOffIcon />}
            </button>
            <button
              className="icon-btn"
              onClick={handleCopy}
              aria-label="Copy password"
            >
              {isCopied ? <CheckIcon /> : <CopyIcon />}
            </button>
            <button
              className="icon-btn"
              onClick={refreshPassword}
              aria-label="Generate new password"
            >
              <RefreshIcon />
            </button>
          </div>
        </div>

        <div className="controls">
          <div className="length-control">
            <div className="length-header">
              <label htmlFor="length-slider">Length</label>
              <span className="length-value">{options.length}</span>
            </div>
            <input
              type="range"
              id="length-slider"
              className="length-slider"
              min="8"
              max="16"
              value={options.length}
              onChange={handleLengthChange}
            />
          </div>

          <div className="options">
            <Toggle
              id="include-numbers"
              label="Include Numbers"
              isActive={options.includeNumbers}
              onToggle={toggleNumbers}
            />
            <Toggle
              id="include-special"
              label="Special Characters"
              isActive={options.includeSpecial}
              onToggle={toggleSpecial}
            />
            <Toggle
              id="include-mixed"
              label="Mixed Case"
              isActive={options.includeMixed}
              onToggle={toggleMixed}
            />
          </div>
        </div>
      </main>

      <div className={`toast ${showToast ? "show" : ""}`}>{toastMessage}</div>

      <footer className="dev-credit">
        <div>© {new Date().getFullYear()} All rights reserved</div>
        <div>
          Crafted by{" "}
          <a
            href="https://github.com/chetan-ranganath"
            target="_blank"
            rel="noopener noreferrer"
          >
            Chet
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
