//Three methods to add CSS
//1.External
//2.Modules
//3.Inline
//Refer minute 32 to 40 : Brocode React
function Button() {

  const styles = {
    backgroundColor: "hsl(200, 100%, 50%)",
    color: "white",
    padding: "10px 20px",
    borderRadius: "7px",
    border: "none",
    cursor: "pointer",
  }

  return (<button style={styles}>Click me</button>);
}

export default Button