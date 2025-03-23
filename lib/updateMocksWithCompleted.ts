const transformStaticMockWithDb = (mocksArray, completedMocksArray) => {
  return mocksArray.map((mock) => {
    const entry = completedMocksArray?.find((item) => item.mock === mock.id);
    return {
      ...mock,
      completed: Boolean(entry),
      sessions: entry ? entry.sessions : [],
    };
  });
};

export default transformStaticMockWithDb;
