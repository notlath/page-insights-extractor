export function setupForm() {
  const form = document.getElementById("psi-form");
  const urlInput = document.getElementById("url-input");
  const fetchBtn = document.getElementById("fetch-btn");
  const btnText = document.querySelector(".btn-text");
  const btnLoader = document.querySelector(".btn-loader");
  const errorMessage = document.getElementById("error-message");
  const resultSection = document.getElementById("result-section");
  const jsonOutput = document.getElementById("json-output");
  const copyBtn = document.getElementById("copy-btn");
  const downloadBtn = document.getElementById("download-btn");

  let currentJsonData = null;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const urlToFetch = urlInput.value.trim();
    if (!urlToFetch) return;

    // Ensure URL has http/https
    let processedUrl = urlToFetch;
    if (!/^https?:\/\//i.test(processedUrl)) {
      processedUrl = "https://" + processedUrl;
    }

    const strategy = document.querySelector(
      'input[name="strategy"]:checked',
    ).value;
    const apiKey = import.meta.env.VITE_API_KEY;

    // Reset UI state
    hideError();
    resultSection.classList.add("hidden");
    setLoading(true);

    try {
      // Encode the URL for the query string
      const encodedUrl = encodeURIComponent(processedUrl);

      // Build URL using the hidden env key
      let apiUrl = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodedUrl}&strategy=${strategy.toUpperCase()}`;
      if (apiKey) {
        apiUrl += `&key=${apiKey}`;
      }

      const response = await fetch(apiUrl);

      if (!response.ok) {
        const errorData = await response.json();
        const userFriendlyError =
          errorData.error?.message || `HTTP Error: ${response.status}`;
        throw new Error(userFriendlyError);
      }

      const data = await response.json();
      currentJsonData = data;

      // Format and highlight JSON
      displayJson(data);
    } catch (error) {
      console.error("Fetch error:", error);
      showError(`Failed to fetch PageSpeed data. ${error.message}`);
    } finally {
      setLoading(false);
    }
  });

  copyBtn.addEventListener("click", () => {
    if (!currentJsonData) return;

    // Copy raw JSON string to clipboard
    const jsonString = JSON.stringify(currentJsonData, null, 2);

    navigator.clipboard
      .writeText(jsonString)
      .then(() => {
        const originalHTML = copyBtn.innerHTML;
        copyBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg> Copied!`;
        copyBtn.style.color = "#10b981";
        copyBtn.style.borderColor = "rgba(16, 185, 129, 0.4)";

        setTimeout(() => {
          copyBtn.innerHTML = originalHTML;
          copyBtn.style.color = "";
          copyBtn.style.borderColor = "";
        }, 2000);
      })
      .catch((err) => {
        console.error("Failed to copy text: ", err);
        alert("Failed to copy to clipboard.");
      });
  });

  downloadBtn.addEventListener("click", () => {
    if (!currentJsonData) return;

    const jsonString = JSON.stringify(currentJsonData, null, 2);
    const blob = new Blob([jsonString], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    // create a clean filename
    const cleanUrlName = urlInput.value
      .replace(/[^a-z0-9]/gi, "_")
      .toLowerCase();
    a.href = url;
    a.download = `pagespeed_${cleanUrlName}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });

  function setLoading(isLoading) {
    if (isLoading) {
      fetchBtn.disabled = true;
      btnText.classList.add("hidden");
      btnLoader.classList.remove("loader-hidden");
      urlInput.disabled = true;
      document
        .querySelectorAll('input[type="radio"]')
        .forEach((el) => (el.disabled = true));
    } else {
      fetchBtn.disabled = false;
      btnText.classList.remove("hidden");
      btnLoader.classList.add("loader-hidden");
      urlInput.disabled = false;
      document
        .querySelectorAll('input[type="radio"]')
        .forEach((el) => (el.disabled = false));
    }
  }

  function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove("error-hidden");
  }

  function hideError() {
    errorMessage.textContent = "";
    errorMessage.classList.add("error-hidden");
  }

  function displayJson(data) {
    const rawJsonString = JSON.stringify(data, null, 2);
    // Apply simple syntax highlighting regex
    const highlightedJson = syntaxHighlight(rawJsonString);

    jsonOutput.innerHTML = highlightedJson;

    // Show the result section
    resultSection.classList.remove("hidden");

    // Scroll to results slightly
    setTimeout(() => {
      resultSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  }

  // Basic regex-based JSON syntax highlighting
  function syntaxHighlight(json) {
    json = json
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    return json.replace(
      /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,
      function (match) {
        let cls = "json-number";
        if (/^"/.test(match)) {
          if (/:$/.test(match)) {
            cls = "json-key";
            // Optional: remove quotes around keys for cleaner look
            // match = match.replace(/"/g, '');
          } else {
            cls = "json-string";
          }
        } else if (/true|false/.test(match)) {
          cls = "json-boolean";
        } else if (/null/.test(match)) {
          cls = "json-null";
        }
        return '<span class="' + cls + '">' + match + "</span>";
      },
    );
  }
}
