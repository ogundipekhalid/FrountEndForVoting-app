async function updateCandidate(id, updateData) {
    // updateData should be a FormData object if including files, or JSON otherwise
    const response = await fetch(`/api/candidate/update/${id}`, {
        method: 'PUT',
        body: updateData // Use FormData for file upload, JSON.stringify for JSON
    });
    return await response.json();
}