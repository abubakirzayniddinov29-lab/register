import styles from './App.module.css'

function App() {

  return (
    <>
      <div className="register">
        <h1 className={styles.title}>Register</h1>
        <form className={styles.username}>
          <label htmlFor="username">Username:</label>
          <input type="text" id="username" name="username" />
        </form>
        <form className={styles.password}>
          <label htmlFor="password">Password:</label>
          <input type="password" id="password" name="password" />
        </form>
        <form className={styles.confirm}>
          <label htmlFor="confirm">Confirm Password:</label>
          <input type="password" id="confirm" name="confirm" /> 
        </form>
        <form className={styles.submit}>
          <label htmlFor="submit">Submit:</label>
          <input type="submit" id="submit" name="submit" /> 
        </form>
      </div>
    </>
  )
}

export default App
