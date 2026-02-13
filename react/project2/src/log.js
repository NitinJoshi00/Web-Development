import PropTypes from 'prop-types'

function Login({ username = 'Guest', isLoggedIn = false }) {
    return (
       isLoggedIn ? <h2>Welcome {username}</h2> : <h2>Please log in to continue!</h2>
    );
}

Login.propTypes = {
    username: PropTypes.string,
    isLoggedIn: PropTypes.bool,
}



export default Login