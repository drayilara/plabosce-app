const updateMocksWithCompleted = (mocksArray, completedMocksArray) => {
  return mocksArray.map((mock) => ({
    ...mock,
    completed: completedMocksArray?.includes(mock.id),
  }));
};

export default updateMocksWithCompleted;