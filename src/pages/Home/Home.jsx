import styles from './Home.module.css';

const Home = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Welcome to Contact Book</h1>
      <p className={styles.text}>
        Manage your contacts easily. Register or log in to get started.
      </p>
    </div>
  );
};

export default Home;
