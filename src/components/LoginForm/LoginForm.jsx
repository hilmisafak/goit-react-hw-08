import { useFormik } from 'formik';
import { useDispatch } from 'react-redux';
import { logIn } from '../../redux/auth/operations';
import styles from './LoginForm.module.css';

const LoginForm = () => {
  const dispatch = useDispatch();

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    onSubmit: (values) => {
      dispatch(logIn(values));
    },
  });

  return (
    <form onSubmit={formik.handleSubmit} className={styles.form}>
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
        Log In
      </button>
    </form>
  );
};

export default LoginForm;
