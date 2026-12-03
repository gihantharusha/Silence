export const getTimeAndDate = () => {
  const now = new Date();

  const date = now.toLocaleDateString("en-GB");

  const time = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  return {
    time,
    date,
  };
};
