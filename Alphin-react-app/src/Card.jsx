import hod from './assets/HOD.jpg'
function Card() {
  return (
    <div className="card">
      <img className='card-image' src={hod} alt="profile picture"></img>
      <h2 className='card-title'>Alphin Brocode</h2>
      <p className='card-para'>I am a student</p>

    </div>
  );
}
export default Card