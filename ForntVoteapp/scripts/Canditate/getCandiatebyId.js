async function getCandidateById(id) {
    const response = await fetch(`/api/candidate/${id}`);
    return await response.json();
}