"use client";

import { useState, useEffect } from "react";
import { handleFormSubmission } from "@/app/actions/formActions";

function ClientCounter() {
  const [counter, setCounter] = useState(0);

  return (
    <div
      style={{
        background: "#f0f8ff",
        padding: "16px",
        margin: "16px 0",
        border: "2px solid #4169e1",
        borderRadius: "8px",
      }}
    >
      <h3>Client State Test</h3>
      <p>
        Counter: <strong>{counter}</strong>
      </p>
      <button
        onClick={() => setCounter((c) => c + 1)}
        style={{
          padding: "8px 16px",
          background: "#4169e1",
          color: "white",
          border: "none",
          borderRadius: "4px",
          marginRight: "8px",
        }}
      >
        Increment Counter
      </button>
      <button
        onClick={() => setCounter(0)}
        style={{
          padding: "8px 16px",
          background: "#666",
          color: "white",
          border: "none",
          borderRadius: "4px",
        }}
      >
        Reset
      </button>
      <p style={{ fontSize: "14px", color: "#666", marginTop: "8px" }}>
        ✓ Client-side navigation: Counter persists
        <br />✗ Full page reload: Counter resets to 0
      </p>
    </div>
  );
}

export function FormTestPage() {
  const [result, setResult] = useState<any>(null);
  const [currentFilter, setCurrentFilter] = useState<string>("");
  const [currentTag, setCurrentTag] = useState<string>("");

  useEffect(() => {
    const updateFilter = () => {
      const urlParams = new URLSearchParams(window.location.search);
      const filter = urlParams.get("filter");
      const tag = urlParams.get("tag");
      setCurrentFilter(filter || "all");
      setCurrentTag(tag || "");
    };
    
    // Update on initial load
    updateFilter();
    
    // Listen for navigation changes (popstate for back/forward, and custom event for client navigation)
    const handleNavigation = () => {
      updateFilter();
    };
    
    window.addEventListener('popstate', handleNavigation);
    window.addEventListener('urlchange', handleNavigation);
    
    // Also listen for href clicks by overriding the default behavior
    const handleLinkClick = (e: Event) => {
      const target = e.target as HTMLAnchorElement;
      if (target.tagName === 'A' && target.href.includes('/form-test?filter=')) {
        // Small delay to ensure URL has updated
        setTimeout(updateFilter, 10);
      }
    };
    
    document.addEventListener('click', handleLinkClick);
    
    return () => {
      window.removeEventListener('popstate', handleNavigation);
      window.removeEventListener('urlchange', handleNavigation);
      document.removeEventListener('click', handleLinkClick);
    };
  }, []);

  const handleTagAction = async (tagName: string) => {
    const formData = new FormData();
    formData.set("action", "add_tag");
    formData.set("tag", tagName);
    const serverResult = await handleFormSubmission(formData);
    setResult(serverResult);
    
    // Update URL with tag query param (client-side navigation)
    const url = new URL(window.location.href);
    url.searchParams.set("tag", tagName.toLowerCase());
    window.history.pushState({}, "", url.toString());
  };

  return (
    <div>
      <h1>Todo App - Testing Navigation</h1>
      <p>
        Current filter: <strong>{currentFilter}</strong>
        {currentTag && (
          <span> | Current tag: <strong style={{color: "#9c27b0"}}>{currentTag}</strong></span>
        )}
      </p>

      <ClientCounter />

      {result && (
        <div
          style={{
            background: "#e8f5e8",
            padding: "16px",
            margin: "16px 0",
            border: "1px solid #4caf50",
            borderRadius: "4px",
          }}
        >
          <h3>✅ Tag Added Successfully!</h3>
          <p>{result.message}</p>
          <p>
            <small>Added at: {result.timestamp}</small>
          </p>
        </div>
      )}

      <h2>Test 1: Filter Links (should use client router)</h2>
      <div style={{ margin: "16px 0" }}>
        <a 
          href="/form-test?filter=all" 
          style={{ 
            margin: "0 8px", 
            padding: "4px 8px", 
            background: currentFilter === "all" ? "#007cba" : "#f0f0f0",
            color: currentFilter === "all" ? "white" : "black",
            textDecoration: "none",
            borderRadius: "4px"
          }}
        >
          All
        </a>
        <a 
          href="/form-test?filter=completed" 
          style={{ 
            margin: "0 8px", 
            padding: "4px 8px", 
            background: currentFilter === "completed" ? "#007cba" : "#f0f0f0",
            color: currentFilter === "completed" ? "white" : "black",
            textDecoration: "none",
            borderRadius: "4px"
          }}
        >
          Completed
        </a>
        <a 
          href="/form-test?filter=pending" 
          style={{ 
            margin: "0 8px", 
            padding: "4px 8px", 
            background: currentFilter === "pending" ? "#007cba" : "#f0f0f0",
            color: currentFilter === "pending" ? "white" : "black",
            textDecoration: "none",
            borderRadius: "4px"
          }}
        >
          Pending
        </a>
        <a 
          href="/form-test?filter=in-progress" 
          style={{ 
            margin: "0 8px", 
            padding: "4px 8px", 
            background: currentFilter === "in-progress" ? "#007cba" : "#f0f0f0",
            color: currentFilter === "in-progress" ? "white" : "black",
            textDecoration: "none",
            borderRadius: "4px"
          }}
        >
          In Progress
        </a>
      </div>

      <h2>Test 2: Tag Actions (server functions - should NOT cause reload)</h2>
      <div style={{ margin: "16px 0" }}>
        <button 
          onClick={() => handleTagAction("Work")}
          style={{ 
            margin: "0 8px 8px 0", 
            padding: "4px 8px", 
            background: "#4caf50",
            color: "white",
            border: "none",
            borderRadius: "4px"
          }}
        >
          + Work
        </button>
        <button 
          onClick={() => handleTagAction("Personal")}
          style={{ 
            margin: "0 8px 8px 0", 
            padding: "4px 8px", 
            background: "#ff9800",
            color: "white",
            border: "none",
            borderRadius: "4px"
          }}
        >
          + Personal
        </button>
        <button 
          onClick={() => handleTagAction("Urgent")}
          style={{ 
            margin: "0 8px 8px 0", 
            padding: "4px 8px", 
            background: "#9c27b0",
            color: "white",
            border: "none",
            borderRadius: "4px"
          }}
        >
          + Urgent
        </button>
      </div>

      <div
        style={{
          marginTop: "32px",
          padding: "16px",
          background: "#f5f5f5",
          borderRadius: "4px",
        }}
      >
        <h3>How to Test Reload Behavior:</h3>
        <ol>
          <li>Increment the counter to 5</li>
          <li>Try different interactions:</li>
          <ul>
            <li><strong>Filter Links</strong>: Counter persists (client router)</li>
            <li><strong>Tag Actions</strong>: Counter persists (server functions)</li>
          </ul>
        </ol>
      </div>

      <p>
        <a href="/" style={{ color: "#007cba", textDecoration: "underline" }}>
          ← Back to Home
        </a>
      </p>
    </div>
  );
}
