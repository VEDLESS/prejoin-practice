import axios from "axios";
for (const url of [
  "https://jsonplaceholder.typicode.com/posts/1",
  "https://pokeapi.co/api/v2/pokemon/1",
  "https://api.github.com/repos/nodejs/node",
]) {
  try {
    const { data } = await axios.get(url, { timeout: 5000 });
    console.log(url, data.id, data.title ?? data.name);
  } catch (error) {
    if (!axios.isAxiosError(error)) throw error;
    const status = error.response?.status;
    console.error(
      url,
      status
        ? (status >= 500 ? "Server error" : "Client error") + " " + status
        : error.code === "ECONNABORTED"
          ? "Timed out"
          : "Network failure",
    );
    process.exitCode = 1;
  }
}
