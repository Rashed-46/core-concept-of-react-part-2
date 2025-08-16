export default function Friend({ friend }) {
  console.log(friend);
  const { name, email, username } = friend;
  return (
    <div className="box">
      <h2>Name: {name}</h2>
      <h5>Username: {username}</h5>
      <p>Email: {email}</p>
    </div>
  );
}
