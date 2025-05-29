import cubejs from "@cubejs-client/core";

export const cubejsApi = cubejs("YOUR-CUBEJS-TOKEN", {
  apiUrl: "http://localhost:4000/cubejs-api/v1", // URL của Cube.js backend
});
