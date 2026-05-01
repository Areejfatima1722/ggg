"use client";
import { useState } from "react";

export default function Page() {
  const [page, setPage] = useState("home");

  const img = {
    home: "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
    about: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    services: "https://images.unsplash.com/photo-1551434678-e076c223a692",
    portfolio: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8",
    contact: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4",
  };

  const Card = ({ title, image }: any) => (
    <div className="bg-white/20 backdrop-blur p-6 rounded-xl text-center hover:scale-105 transition">
      <img src={image} className="h-40 w-full object-cover rounded mb-3" />
      <h2 className="text-xl font-bold">{title}</h2>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-linear-to-r from-blue-500 to-purple-500 text-white">
      <nav className="flex justify-between p-4 bg-black">
        <h1>Agency</h1>
        <div className="flex gap-6">
          {["home","about","services","portfolio","contact"].map(p=>(
            <button key={p} onClick={()=>setPage(p)}>{p}</button>
          ))}
        </div>
      </nav>

      <div className="flex-1 p-6">
        {page==="home" && <Card title="Welcome Agency" image={img.home}/>}
        {page==="about" && <Card title="About Us" image={img.about}/>}
        {page==="services" && <Card title="Our Services" image={img.services}/>}
        {page==="portfolio" && <Card title="Portfolio" image={img.portfolio}/>}
        {page==="contact" && <Card title="Contact" image={img.contact}/>}
      </div>

      <footer className="text-center p-4 bg-black mt-auto">© 2026</footer>
    </div>
  );
}