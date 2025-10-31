async function createCandidate(formData) {
    // formData should be a FormData object with all candidate fields
    const response = await fetch('/api/candidate/create', {
        method: 'POST',
        body: formData
    });
    return await response.json();
}

//note
// Example usage:
const formData = new FormData();
formData.append('name', 'John Doe');
formData.append('party', 'Demo Party');
formData.append('phoneNumber', '1234567890');
formData.append('password', 'password123');
formData.append('email', 'john@example.com');
formData.append('matricNumber', 'MAT123');
formData.append('positionId', 'pos1'); // For single selection
formData.append('imageFile', fileInput.files[0]); // File upload
formData.append('electionId', 'elec1');
formData.append('applicationUserId', 'user1');
// Add other fields as needed

createCandidate(formData).then(console.log);

// //////
document.getElementById('candidateForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData();

    formData.append('Name', form.Name.value);
    formData.append('Party', form.Party.value);
    formData.append('PhoneNumber', form.PhoneNumber.value);
    formData.append('Password', form.Password.value);
    formData.append('Email', form.Email.value);
    formData.append('MatricNumber', form.MatricNumber.value);
    formData.append('PositionId', form.PositionId.value);
    formData.append('position', form.position.value);
    formData.append('ElectionId', form.ElectionId.value);
    formData.append('VoteCount', form.VoteCount.value);
    formData.append('FaceImage', form.FaceImage.files[0]);

    const response = await fetch('https://localhost:44367/api/Candidate/create', {
        method: 'POST',
        body: formData
    });
    const result = await response.json();
    alert(result.message || (result.Status ? "Candidate created!" : "Error"));
});

/// Populate list 
// Populate positions
fetch('/api/position/all')
  .then(res => res.json())
  .then(data => {
    const select = document.getElementById('positionSelect');
    data.forEach(pos => {
      const option = document.createElement('option');
      option.value = pos.id;
      option.textContent = pos.name;
      select.appendChild(option);
    });
  });

// Populate elections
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

// Submit form
document.getElementById('candidateForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    // VoteCount is already hidden in the form, but you can also ensure it here:
    if (!formData.has('VoteCount')) formData.append('VoteCount', 0);

    const response = await fetch('/api/candidate/create', {
        method: 'POST',
        body: formData
    });
    const result = await response.json();
    alert(result.message || (result.Status ? "Candidate created!" : "Error"));
});