

const UserCard = ({ user }) => {
  const avatarUrl = `https://avatars.dicebear.com/v2/avataaars/${user.username}.svg?options[mood][]=happy`;

  return (
    <div className="card mb-4">
      <div className="card-body row p-2 d-flex">
        <img 
          src={avatarUrl} 
          alt={user.name} 
          width="210"
          height="210"
          className="ml-3 mr-4"
        />
        <div  >
        <h3 className="card-title">{user.name}</h3>
        <p className="card-text">
          <strong>Email:</strong> {user.email}<br />
          <strong>Phone:</strong> {user.phone}<br />
          <strong>Website:</strong> {user.website}<br />
          <strong>Company:</strong> {user.company.name}<br />
          <strong>Address:</strong> {user.address.street}, {user.address.city}, {user.address.zipcode}
        </p>
        </div>
      </div>
    </div>
  );
};

export default UserCard;