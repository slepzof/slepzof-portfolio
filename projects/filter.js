const industrySelect = document.querySelector('select');
const projectStatus = document.querySelector('#project-status');
const projectList = document.querySelector('.project-list');
const projects = [...projectList.children];

industryCatalog.forEach(([id, title]) => industrySelect.add(new Option(title, id)));
industrySelect.parentElement.hidden = false;

function showProjects() {
  const industry = industryCatalog.find(([id]) => id === new URL(location.href).searchParams.get('industry'));
  const [id, title, total] = industry || ['', '', 0];
  industrySelect.value = id;
  let published = 0;
  projects.forEach(project => {
    project.hidden = Boolean(id && project.dataset.industry !== id);
    if (!project.hidden) published++;
  });
  projectList.hidden = published === 0;
  projectStatus.textContent = id
    ? title + ' · В каталоге ' + total + '. ' + (published ? 'Опубликовано кейсов: ' + published + '.' : 'Кейсы этой индустрии пока не опубликованы.')
    : '';
}

industrySelect.addEventListener('change', () => {
  const url = new URL(location.href);
  if (industrySelect.value) url.searchParams.set('industry', industrySelect.value);
  else url.searchParams.delete('industry');
  history.pushState(null, '', url);
  showProjects();
});
addEventListener('popstate', showProjects);
showProjects();
