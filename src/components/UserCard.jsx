

export default function UserCard({user}) {
    if (!user) return null;
    return (
        <div className="user-card">
            <img src={user.avatar_url} alt={`${user.login}'s avatar`} width="100" />
            <h2>{user.login}</h2>
            <p>{user.bio}</p>
            <p>Followers: {user.followers} | Following: {user.following}</p>
        </div>
    )
}