const sortSelect = document.getElementById("sort-select");
const applicationRow = document.getElementById("application-row");
const prevPageBtn = document.getElementById("prev-page-btn");
const nextPageBtn = document.getElementById("next-page-btn");
const curPageBtn = document.getElementById("cur-page-btn");
const search = document.getElementById("search-field");
const searchBtn = document.getElementById("search-btn");

searchBtn.addEventListener("click", async () => {
  const pageForFetching = 1;

  await getApplications(pageForFetching);
});

sortSelect.addEventListener("click", async () => {
  const pageForFetching = 1;

  await getApplications(pageForFetching);
});

prevPageBtn.addEventListener("click", async () => {
  const pageForFetching = Number(curPageBtn.getHTML().split(":")[1]) - 1;

  await getApplications(pageForFetching);
});

nextPageBtn.addEventListener("click", async () => {
  const pageForFetching = Number(curPageBtn.getHTML().split(":")[1]) + 1;

  await getApplications(pageForFetching);
});

async function getApplications(page) {
  const selectedIndex = sortSelect.selectedIndex;
  const option = sortSelect.querySelectorAll("option")[selectedIndex];
  const searchValue = search.value;

  try {
    const { applications, pagination } = await fetchApplications(
      option.value.toString(),
      page,
      searchValue
    );

    let applicationsHtml = "";
    for (let i = 0; i < applications?.length; i++) {
      applicationsHtml += `
      <li
          class="list-group-item d-flex justify-content-between align-items-center"
          id="application-row"
        >
          <span style="width: 200px">${applications[i].createdAt}</span>
          <span style="width: 200px">${applications[i].clientName}</span>
          <span style="width: 200px">${applications[i].phone}</span>
          <span style="width: 200px">${applications[i].problem}</span>
        </li>
    `;
    }

    applicationRow.innerHTML = applicationsHtml;

    if (pagination.prevPage) prevPageBtn.disabled = false;
    else prevPageBtn.disabled = true;
    if (pagination.nextPage) nextPageBtn.disabled = false;
    else nextPageBtn.disabled = true;
    curPageBtn.innerHTML = `Текущая страница: ${pagination.page}`;
  } catch (e) {
    console.error(e);
  }
}

async function fetchApplications(sortField, page, searchValue) {
  return fetch(
    `/applications&sortField=${sortField}&page=${page}&search=${searchValue}`
  ).then((res) => res.json());
}
