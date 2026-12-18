# -*- coding: utf-8 -*-
"""
VisualDSA_Immersive - Master Suite Builder
Assembles all modules into standalone index.html and preview.html.
"""
import os
import re

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
SRC_DIR = os.path.join(BASE_DIR, "src")
CSS_PATH = os.path.join(BASE_DIR, "css", "immersive_style.css")
OUT_INDEX = os.path.join(BASE_DIR, "index.html")
OUT_PREVIEW = os.path.join(BASE_DIR, "preview.html")

def clean_module_code(code_str):
    """Strips ESM import/export declarations while keeping symbols accessible in global React scope."""
    code_str = re.sub(r'import\s+[\s\S]*?from\s+[\'"].*?[\'"];?\n?', '', code_str)
    code_str = re.sub(r'import\s+[\'"].*?[\'"];?\n?', '', code_str)
    code_str = re.sub(r'export\s+default\s+', '', code_str)
    code_str = re.sub(r'export\s+const\s+', 'const ', code_str)
    code_str = re.sub(r'export\s+function\s+', 'function ', code_str)
    code_str = re.sub(r'export\s+class\s+', 'class ', code_str)
    code_str = re.sub(r'export\s+let\s+', 'let ', code_str)
    code_str = re.sub(r'export\s+var\s+', 'var ', code_str)
    code_str = re.sub(r'export\s*\{[\s\S]*?\};?\n?', '', code_str)
    return code_str

def read_src(rel_path):
    full_path = os.path.join(SRC_DIR, rel_path)
    with open(full_path, "r", encoding="utf-8") as f:
        return f.read()

def main():
    print("Compiling VisualDSA Immersive Suite...")

    # 1. Read CSS
    with open(CSS_PATH, "r", encoding="utf-8") as f:
        css_content = f.read()

    # 2. Read modules in dependency order
    modules = [
        "algorithms/stepGeneratorInterface.js",
        "data/categories.js",
        "data/algorithms.js",
        "data/pythonSnippets.js",
        "data/javaSnippets.js",
        "data/leetcodeProblems.js",
        "engine/SoundEngine.js",
        "engine/AnimationEngine.js",
        "algorithms/sorting/bubbleSort.js",
        "algorithms/universalStepGenerator.js",
        "components/common/Background3D.jsx",
        "components/common/NavigationHeader.jsx",
        "components/common/ConceptIllustration.jsx",
        "components/common/LeetCodeModal.jsx",
        "components/home/HeroSection.jsx",
        "components/exploration/CategoryShowroom.jsx",
        "components/collection/AlgorithmCollection.jsx",
        "components/algorithm/SectionVisualizer.jsx",
        "components/algorithm/SectionConsole.jsx",
        "components/algorithm/SectionControls.jsx",
        "components/algorithm/SectionComplexityBar.jsx",
        "components/algorithm/SectionCode.jsx",
        "components/algorithm/SectionInputModal.jsx",
        "components/algorithm/AlgorithmPage.jsx",
        "App.jsx"
    ]

    combined_js = []
    for m in modules:
        print(f"  Bundling {m}...")
        raw = read_src(m)
        cleaned = clean_module_code(raw)
        combined_js.append(f"// --- MODULE: {m} ---\n" + cleaned)

    all_scripts = "\n\n".join(combined_js)

    html_template = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>VisualDSA | Interactive Data Structures & Algorithms</title>
  
  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>

  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;600;700;800&family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500;600;700;800&family=Space+Grotesk:wght@700&display=swap" rel="stylesheet">
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='9' fill='%231B1630'/%3E%3Cpath d='M9 10L16 22L23 10' stroke='%23B8A9FF' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round' fill='none'/%3E%3Ccircle cx='9' cy='10' r='3' fill='%23FFE1D0'/%3E%3Ccircle cx='23' cy='10' r='3' fill='%2322A06B'/%3E%3Ccircle cx='16' cy='22' r='3.2' fill='%23FFFFFF'/%3E%3C/svg%3E">

  <!-- React 18 & Babel Standalone -->
  <script src="https://unpkg.com/react@18/umd/react.production.min.js" crossorigin></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js" crossorigin></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>

  <style>
{css_content}
  </style>

  <!-- Diagnostic Startup Catch -->
  <script>
    (function() {{
      window.onerror = function(msg, url, line, col, err) {{
        console.error("Diagnostic Error:", msg, line, col, err);
        // Ignore benign ResizeObserver notifications or audio context warnings
        if (typeof msg === 'string' && (
          msg.indexOf('ResizeObserver') !== -1 ||
          msg.indexOf('AudioContext') !== -1 ||
          msg.indexOf('favicon') !== -1
        )) {{
          return false;
        }}

        // If the application is already mounted and running, do not destroy the DOM
        if (window.__VISUALDSA_MOUNTED__) {{
          return false;
        }}

        var root = document.getElementById('root');
        if (root) {{
          var errorText = msg + " (at " + line + ":" + col + ")";
          var stackText = (err && err.stack) ? err.stack : (err && err.message) ? err.message : '';
          
          root.innerHTML = '<div style="background:#030712;color:#f43f5e;padding:40px;font-family:monospace;min-height:100vh;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;">' +
            '<div style="max-width:760px;width:100%;background:rgba(15,23,42,0.95);border:1px solid rgba(244,63,94,0.4);border-radius:14px;padding:32px;box-shadow:0 20px 40px rgba(0,0,0,0.8);">' +
            '<h2 style="font-size:22px;font-weight:bold;color:#f43f5e;margin:0 0 12px 0;">VisualDSA Diagnostic Notice</h2>' +
            '<p style="margin:0 0 16px 0;color:#cbd5e1;font-size:13px;line-height:1.6;">' + errorText + '</p>' +
            (stackText ? '<pre id="diag-stack" style="margin:0 0 20px 0;color:#fca5a5;background:rgba(0,0,0,0.4);padding:14px;border-radius:8px;font-size:11px;overflow-x:auto;max-height:220px;white-space:pre-wrap;">' + stackText + '</pre>' : '') +
            '<div style="display:flex;gap:12px;flex-wrap:wrap;">' +
            '<button onclick="var s = document.getElementById(\\\'diag-stack\\\'); navigator.clipboard.writeText(s ? s.innerText : \\\'' + errorText + '\\\'); this.innerText = \\\'Copied to Clipboard!\\\';" style="background:rgba(255,255,255,0.1);color:#00f2fe;border:1px solid #00f2fe;padding:8px 16px;border-radius:6px;font-family:monospace;font-weight:bold;cursor:pointer;">Copy Error Details</button>' +
            '<button onclick="window.location.reload();" style="background:#00f2fe;color:#030712;border:none;padding:8px 18px;border-radius:6px;font-family:monospace;font-weight:bold;cursor:pointer;">Reload Page</button>' +
            '</div>' +
            '</div>' +
            '</div>';
        }}
      }};
    }})();
  </script>
</head>
<body style="background:#FFFFFF; color:#1B1630; overflow:hidden;" class="select-none">
  <div id="root">
    <!-- Initial Loading State -->
    <div style="height: 100vh; width: 100vw; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px; background: #FFFFFF; color: #1B1630; font-family: 'DM Sans', sans-serif;">
      <div style="width: 44px; height: 44px; border: 2px solid #E2DDE8; border-top-color: #5B3FD6; border-radius: 50%; animation: spin 0.8s linear infinite;"></div>
      <div style="font-weight: 700; letter-spacing: 0.4px; font-size: 13px;">Loading VisualDSA...</div>
      <style>
        @keyframes spin {{ to {{ transform: rotate(360deg); }} }}
      </style>
    </div>
  </div>

  <script type="text/babel">
    const {{ useState, useEffect, useRef, useCallback, useMemo }} = React;

{all_scripts}

    // Master React Error Boundary
    class VisualDSAErrorBoundary extends React.Component {{
      constructor(props) {{
        super(props);
        this.state = {{ hasError: false, error: null }};
      }}
      static getDerivedStateFromError(error) {{
        return {{ hasError: true, error }};
      }}
      componentDidCatch(error, errorInfo) {{
        console.error("VisualDSA ErrorBoundary caught error:", error, errorInfo);
      }}
      render() {{
        if (this.state.hasError) {{
          return (
            <div style={{{{
              width: '100vw',
              height: '100vh',
              background: '#F6F4F1',
              color: '#1B1630',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px',
              fontFamily: "'DM Sans', sans-serif"
            }}}}>
              <div style={{{{
                background: '#FFFFFF',
                border: '1px solid #E2DDE8',
                borderRadius: '24px',
                padding: '36px',
                maxWidth: '680px',
                width: '100%',
                textAlign: 'center',
                boxShadow: '0 20px 40px rgba(27, 22, 48, 0.08)'
              }}}}>
                <div style={{{{ fontSize: '32px', marginBottom: '14px' }}}}>⚠️</div>
                <h2 style={{{{ fontSize: '20px', fontWeight: 700, fontFamily: "'Bricolage Grotesque', sans-serif", color: '#9A3324', marginBottom: '10px' }}}}>
                  VisualDSA Runtime Recovery
                </h2>
                <p style={{{{ color: '#5C566E', fontSize: '14px', lineHeight: '1.6', marginBottom: '24px' }}}}>
                  {{this.state.error?.message || 'A runtime condition occurred. You can restore your session immediately.'}}
                </p>
                <div style={{{{ display: 'flex', gap: '12px', justifyContent: 'center' }}}}>
                  <button
                    onClick={{() => {{
                      this.setState({{ hasError: false, error: null }});
                      window.location.reload();
                    }}}}
                    style={{{{
                      background: '#1B1630',
                      color: '#FFFFFF',
                      border: 'none',
                      padding: '10px 24px',
                      borderRadius: '999px',
                      fontWeight: 700,
                      fontSize: '13px',
                      cursor: 'pointer'
                    }}}}
                  >
                    Restore Session
                  </button>
                </div>
              </div>
            </div>
          );
        }}
        return this.props.children;
      }}
    }}

    // Mount Master React App
    window.__VISUALDSA_MOUNTED__ = true;
    const rootElement = document.getElementById('root');
    const root = ReactDOM.createRoot(rootElement);
    root.render(
      <VisualDSAErrorBoundary>
        <App />
      </VisualDSAErrorBoundary>
    );
  </script>
</body>
</html>
"""

    with open(OUT_INDEX, "w", encoding="utf-8") as f:
        f.write(html_template)
    print(f"Generated {OUT_INDEX} ({len(html_template)} bytes)")

    with open(OUT_PREVIEW, "w", encoding="utf-8") as f:
        f.write(html_template)
    print(f"Generated {OUT_PREVIEW} ({len(html_template)} bytes)")

    print("Compilation complete successfully!")

if __name__ == "__main__":
    main()
