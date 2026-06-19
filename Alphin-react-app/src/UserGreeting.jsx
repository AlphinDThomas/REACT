import PropTypes from 'prop-types';

function UserGreeting(props) {
  console.log(props);

  const welcomeMessage = (
    <h2 className="welcome-message">
      Welcome {props.username}
    </h2>
  );

  const loginPrompt = (
    <h2 className="login-prompt">
      Please log in to continue
    </h2>
  );

  return props.IsLoggedIn ? welcomeMessage : loginPrompt;
}

UserGreeting.propTypes = {
  IsLoggedIn: PropTypes.bool,
  username: PropTypes.string,
};

UserGreeting.defaultProps = {
  IsLoggedIn: false,
  username: "Guest",
};

export default UserGreeting;