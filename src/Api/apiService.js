export const uploadResume = async (file) => {
  const formData = new FormData();
  formData.append("resume", file);

  const res = await fetch(`${import.meta.env.VITE_API_URL}/upload-resume`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${import.meta.env.VITE_API_KEY}`,
    },
    body: formData,
  });

  if (!res.ok) throw new Error("Upload failed");
  return res.json();
};

export const sendMessage = async (message) => {
  const res = await fetch(`${import.meta.env.VITE_API_URL}/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message }),
  });

  if (!res.ok) throw new Error("Chat failed");
  return res.json();
};
