import reactLogo from '../../assets/react.svg';

export default function ComponentCard({qt, product}){
return(
     <div className="c-card">
        <h3>{qt}</h3>
                {/* <h3>{title}</h3> */}

        {/* <h6>{description}</h6> */}
                <h6>{product}</h6>

         {/* product aqui */}

        <img src={reactLogo} alt="" />
    </div>
)
}
 