import ButtonComponent from '../ButtonComponent';
import './Login.css';
import { useState } from "react";


export default function Login({children, functionForClick}) {
    const [isActive, setActive] = useState(false);

    // function handleClick() {
    //     setActive(!isActive) && alert(message);
    // }



    function handleClick(message){
        alert(message);
        setActive(true);
    }

  return (
    <div>
      <h2>Login</h2>
      <div className="control-row">
        <div className="control no-margin">
          <label htmlFor="email">Email</label>
          <input />
        </div>
 
        <div className="control no-margin">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" name="password" />
        </div>
      </div>
 
      <p className="form-actions">
        {/* Alert */}
        {/* <ButtonComponent functionForClick={() =>handleClick('Login Leo')}> Login </ButtonComponent> */} 

        {/* ou Console log a funcionar */}
        {/* <ButtonComponent isActive={isActive == 'Login Leo'} functionForClick={() =>console.log('Login Leo')}> Login </ButtonComponent> */}

<ButtonComponent
    isActive={isActive} functionForClick={() =>handleClick('Leo')} >
    Login
</ButtonComponent>

      </p>
    </div>
  );

      <div>owner@mail.pt</div>

}
 