function Form({ onSubmit }) {
  const handleSubmit = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const role = e.target.role.value;

    const data = { name, email, role };

    onSubmit(data);

    e.target.reset(); 
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Enter Details</h2>

      <input name="name" placeholder="Name" required />
      <br /><br />

      <input name="email" placeholder="Email" required />
      <br /><br />

      <input name="role" placeholder="Role / Title" required />
      <br /><br />

      <button type="submit">Submit</button>
    </form>
  );
}

export default Form;