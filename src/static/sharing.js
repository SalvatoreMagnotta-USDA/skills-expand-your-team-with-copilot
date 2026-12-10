export function getActivityShareData(name, pageUrl) {
  const url = new URL(pageUrl);
  url.search = "";
  url.hash = new URLSearchParams({ activity: name }).toString();

  const text = `Check out ${name} at Mergington High School!`;
  const facebook = new URL("https://www.facebook.com/sharer/sharer.php");
  facebook.searchParams.set("u", url.href);
  const whatsapp = new URL("https://wa.me/");
  whatsapp.searchParams.set("text", `${text} ${url.href}`);
  const x = new URL("https://twitter.com/intent/tweet");
  x.searchParams.set("text", text);
  x.searchParams.set("url", url.href);

  return {
    url: url.href,
    links: [
      { label: "Facebook", url: facebook.href },
      { label: "WhatsApp", url: whatsapp.href },
      { label: "X", url: x.href },
    ],
  };
}

export function createActivitySharing(name) {
  const shareData = getActivityShareData(name, window.location.href);
  const controls = document.createElement("div");
  controls.className = "activity-sharing";
  controls.setAttribute("role", "group");
  controls.setAttribute("aria-label", `Share ${name}`);

  const label = document.createElement("span");
  label.className = "share-label";
  label.textContent = "Share:";
  controls.appendChild(label);

  shareData.links.forEach(({ label, url }) => {
    const link = document.createElement("a");
    link.className = "share-link";
    link.href = url;
    link.textContent = label;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", `Share ${name} on ${label} (opens in a new tab)`);
    controls.appendChild(link);
  });

  const copyButton = document.createElement("button");
  copyButton.type = "button";
  copyButton.textContent = "Copy link";
  copyButton.setAttribute("aria-label", `Copy link to ${name}`);
  controls.appendChild(copyButton);

  const status = document.createElement("span");
  status.className = "share-status";
  status.setAttribute("role", "status");
  controls.appendChild(status);

  const manualCopy = document.createElement("input");
  manualCopy.type = "text";
  manualCopy.readOnly = true;
  manualCopy.value = shareData.url;
  manualCopy.className = "share-url hidden";
  manualCopy.setAttribute("aria-label", `Link to ${name}`);
  controls.appendChild(manualCopy);

  copyButton.addEventListener("click", async () => {
    status.textContent = "";
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(shareData.url);
        status.textContent = "Link copied!";
        manualCopy.classList.add("hidden");
        return;
      } catch (error) {
        console.error("Could not copy activity link:", error);
      }
    }

    status.textContent = "Select and copy the link below to share it.";
    manualCopy.classList.remove("hidden");
    manualCopy.focus();
    manualCopy.select();
  });

  return controls;
}
