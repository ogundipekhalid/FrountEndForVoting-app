

document.getElementById('candidateForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    // VoteCount is already hidden in the form, but you can also ensure it here:
    if (!formData.has('VoteCount')) formData.append('VoteCount', 0);

    const response = await fetch('https://localhost:44367/api/Candidate/create', {
        method: 'POST',
        body: formData
    });
    const result = await response.json();
    alert(result.message || (result.Status ? "Candidate created!" : "Error"));
});