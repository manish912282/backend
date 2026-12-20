import { useState } from "react";
import "./App.css";
import axios from "axios"

const App = () => {
  const [submitted, setSubmitted] = useState(false);


const handleSubmit = async (event) => {
    event.preventDefault();

    console.log("BUTTON CLICKED");

    const formData = new FormData(event.currentTarget);

    console.log("Name:", formData.get("name"));
    console.log("Email:", formData.get("email"));
    console.log("Profile Pic:", formData.get("profilePic"));

    try {
        const response = await axios.post(
            "http://localhost:3000/user/create",
            formData
        );

        console.log("Backend Response:", response.data);

        setSubmitted(true);

    } catch (error) {
        console.log("Axios Error:", error.message);
        console.log("Error Response:", error.response?.data);
    }
};






  
  return (
    <main className="page">
      <section className="profilepic">
        <p className="eyebrow">YOUR ACCOUNT</p> 
        <h1>Create your profile</h1>
        <p className="intro">Add your details and a profile picture to get started.</p>

        <form className="profile-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Your name"
            autoComplete="name"
            required
          />

          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
          />

          <label htmlFor="profile-pic">Profile pic</label>
          <input
            id="profile-pic"
            name="profilePic"
            type="file"
            accept="image/*"
            required
          />
          <p className="field-hint">Choose an image file from your device.</p>

          <button type="submit">Create profile</button>
          {submitted && (
            <p className="form-message" role="status">
              Form submitted. Connect this form to your server to save the profile.
            </p>
          )}
        </form>
      </section>
    </main>
  );
};

export default App;
