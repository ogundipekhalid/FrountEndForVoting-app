async function getCandidateByEmail(email) {
    const response = await fetch(`/api/candidate/email/${encodeURIComponent(email)}`);
    return await response.json();
}