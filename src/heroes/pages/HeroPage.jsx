import { useMemo } from 'react'
import { useNavigate, useParams } from 'react-router'
import { getHeroById } from '../helpers';
import { Navigate } from 'react-router';

export const HeroPage = () => {

  const { id } = useParams();

  const hero = useMemo( () =>  getHeroById( id ), [ id ] );

  const navigate = useNavigate();

  if( !hero ){
    return <Navigate to={"/marvel"} />
  }

  const onNavigateBack = () => {
    navigate(-1)
  }
  
  return (
    <div className='row mt-5'>
      <div className='col-4'>
        <img 
            src={`/src/assets/heroes/${id}.jpg`}
            alt={ hero.superhero }
            //animate.css
            className='img-thumbnail animate__animated animate__fadeInLeft'
        />
      </div>
      <div className='col-8'>
        <h3>{ hero.superhero }</h3>
        <ul className='list-group list-group-flush'>
          <li className='list-group-item'><b>Alter ego:</b> { hero.alter_ego }</li>
          <li className='list-group-item'><b>Publisher:</b> { hero.publisher }</li>
          <li className='list-group-item'><b>First appereance:</b> { hero.first_appearance }</li>
        </ul>

        <h5  className='mt-3'>Characters</h5>
        <p>{hero.characters}</p>

        <button 
          onClick={ onNavigateBack }
          className='btn btn-outline-primary'> 
          Regresar
        </button>
      
      </div>
      

    </div>
  )
}
