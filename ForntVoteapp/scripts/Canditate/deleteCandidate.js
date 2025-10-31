async function deleteCandidate(id) {
    const response = await fetch(`/api/candidate/${id}`, {
        method: 'DELETE'
    });
    return await response.json();
}