import { useFormik } from 'formik';
import { useDispatch } from 'react-redux';
import { register } from '../../redux/auth/operations';
import styles from './RegistrationForm.module.css';

const RegistrationForm = () => {
  const dispatch = useDispatch();

  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      password: '',
    },
    onSubmit: (values) => {
      dispatch(register(values));
    },
  });

  return (
    <form onSubmit={formik.handleSubmit} className={styles.form}>
      <label className={styles.label}>
        Name
        <input
          type="text"
          name="name"
          onChange={formik.handleChange}
          value={formik.values.name}
          className={styles.input}
          required
        />
      </label>
      <label className={styles.label}>
        Email
        <input
          type="email"
          name="email"
          onChange={formik.handleChange}
          value={formik.values.email}
          className={styles.input}
          required
        />
      </label>
      <label className={styles.label}>
        Password
        <input
          type="password"
          name="password"
          onChange={formik.handleChange}
          value={formik.values.password}
          className={styles.input}
          required
        />
      </label>
      <button type="submit" className={styles.button}>
        Register
      </button>
    </form>
  );
};

export default RegistrationForm;
