"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [bio, setBio] = useState("");
  const [country, setCountry] = useState("");
  const [cityState, setCityState] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [taxId, setTaxId] = useState("");
  const [role, setRole] = useState("User");
  const [profileImageUrl, setProfileImageUrl] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);

  const router = useRouter();

  const handle = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!termsAccepted) {
      alert("You must accept the terms and conditions.");
      return;
    }

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },   // ✅ fixed syntax
      body: JSON.stringify({
        username,
        password,
        name,
        last_name: lastName,
        email,
        phone,
        bio,
        country,
        city_state: cityState,
        postal_code: postalCode,
        tax_id: taxId,
        role,
        profileImageUrl,
        tearmsAndConditions: termsAccepted,
      }),
    });

    const data = await res.json();

    if (res.ok) {
      router.push("/dashboard");
    } else {
      alert(data.error);
    }
  };

  return (
    <form onSubmit={handle} className="max-w-md mx-auto mt-10 space-y-3">
      <h1 className="text-2xl font-bold">Register</h1>

      <input className="w-full border p-2" placeholder="Username" required onChange={(e) => setUsername(e.target.value)} />
      <input className="w-full border p-2" placeholder="Password" type="password" required onChange={(e) => setPassword(e.target.value)} />

      <input className="w-full border p-2" placeholder="First Name" onChange={(e) => setName(e.target.value)} />
      <input className="w-full border p-2" placeholder="Last Name" onChange={(e) => setLastName(e.target.value)} />

      <input className="w-full border p-2" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <input className="w-full border p-2" placeholder="Phone" onChange={(e) => setPhone(e.target.value)} />

      <textarea className="w-full border p-2" placeholder="Bio" onChange={(e) => setBio(e.target.value)} />

      <input className="w-full border p-2" placeholder="Country" onChange={(e) => setCountry(e.target.value)} />
      <input className="w-full border p-2" placeholder="City / State" onChange={(e) => setCityState(e.target.value)} />
      <input className="w-full border p-2" placeholder="Postal Code" onChange={(e) => setPostalCode(e.target.value)} />

      <input className="w-full border p-2" placeholder="TAX ID" onChange={(e) => setTaxId(e.target.value)} />

      <input className="w-full border p-2" placeholder="Profile Image URL" onChange={(e) => setProfileImageUrl(e.target.value)} />

      <select className="w-full border p-2" onChange={(e) => setRole(e.target.value)}>
        <option value="User">User</option>
        <option value="Team Manager">Team Manager</option>
        <option value="Admin">Admin</option>
      </select>

      <label className="flex items-center gap-2 mt-2">
        <input
          type="checkbox"
          checked={termsAccepted}
          onChange={(e) => setTermsAccepted(e.target.checked)}
        />
        Accept Terms and Conditions
      </label>

      <button className="w-full bg-blue-600 text-white p-2">Create Account</button>

      <p className="text-center">
        <a href="/login" className="text-blue-600 underline">Sign in</a>
      </p>
    </form>
  );
}
