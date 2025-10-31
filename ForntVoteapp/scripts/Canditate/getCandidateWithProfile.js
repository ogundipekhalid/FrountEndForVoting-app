async function getCandidateWithProfile(id) {
    const response = await fetch(`/api/candidate/profile/${id}`);
    return await response.json();
}