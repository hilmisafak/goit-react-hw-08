import RegistrationForm from '../../components/RegistrationForm/RegistrationForm';
import styles from './Registration.module.css';

const Registration = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Register</h1>
      <RegistrationForm />
    </div>
  );
};

export default Registration;
