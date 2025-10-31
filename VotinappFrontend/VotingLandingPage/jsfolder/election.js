fetch('/api/election/all')
  .then(res => res.json())
  .then(data => {
    const select = document.getElementById('electionSelect');
    data.forEach(elec => {
      const option = document.createElement('option');
      option.value = elec.id;
      option.textContent = elec.title;
      select.appendChild(option);
    });
  });