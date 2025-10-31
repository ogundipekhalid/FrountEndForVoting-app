async function getAllCandidates() {
    const response = await fetch('/api/candidate/all');
    return await response.json();
}