async function fetchGitHubUser(username) {
    const response = await fetch (`https://api.github.com/users/${username}`);
    const data = await response.json();
    console.log('GitHub User Data:', data);
    return data;
}
export default fetchGitHubUser;