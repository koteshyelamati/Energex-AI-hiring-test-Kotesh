const mysql = {
  createPool: () => ({
    query: async (sql: string, params?: any[]) => {
      if (sql.includes("FROM posts WHERE id =")) {
        return [[[{ id: params?.[0] || 1, title: "Mock post" }]]];
      }
      return [[[{ id: 1, title: "Mock post" }, { id: 2, title: "Another post" }]]];
    }
  }),
};

export default mysql;
