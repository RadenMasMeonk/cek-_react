import React,{useState} from 'react'
import Accounts from "./Account/Account.js"
import "./LoginForm.css"

const Loginform = () => {
  const [user, setUser] = useState("");
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // Mencegah halaman reload saat tombol ditekan

    const currentAccount = Accounts.find(
      (acc) => acc.username === user && acc.pin === Number(pin)
    );

    if (currentAccount) {
      setError("");
      alert(`Login berhasil! Selamat datang ${currentAccount.username}`);
    } else {
      setError("Username atau PIN salah!");
    }
  };

  return (
    <div>
      <form className="sign-in-form" onSubmit={handleSubmit}>
        <label>Username</label>
        <input
          type="text"
          value={user}
          onChange={(e) => setUser(e.target.value)}
        />

        <label>PIN</label>
        <input
          type="password"
          value={pin}
          onChange={(e) => setPin(e.target.value)}
        />

        <button type="submit">Login</button>
        {error && <p className="error-text">{error}</p>}
      </form>
    </div>
  );
};

export default Loginform;
