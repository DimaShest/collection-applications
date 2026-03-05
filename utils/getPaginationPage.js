function getPaginationPages(page, totalCount, limit) {
  const pages = Math.ceil(totalCount / limit);

  let prevPage = null;
  let nextPage = null;

  if (page != 1) prevPage = Number(page) - 1;
  if (page != pages) nextPage = Number(page) + 1;

  return { page, prevPage, nextPage };
}

module.exports = getPaginationPages;
