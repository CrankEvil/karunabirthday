import { useState } from "react";
import { gifts } from "../data/birthdayData";

export default function SecretGiftBoxes() {
  const [message, setMessage] = useState("");

  return (
    <section className="min-h-screen py-32 px-8">

      <h1 className="title-font text-7xl text-center text-gradient mb-20">
        Secret Gifts
      </h1>

      <div className="grid md:grid-cols-3 gap-8">

        {gifts.map((gift, index) => (

          <button
            key={index}
            onClick={() => setMessage(gift)}
            className="
            glass
            p-10
            rounded-3xl
            text-6xl
            hover:scale-105
            transition"
          >
            🎁
          </button>

        ))}
        <div
 className="
 absolute
 inset-0
 bg-gradient-to-t
 from-pink-500/20
 to-transparent
 blur-3xl"
/>

      </div>

      {message && (
        <div className="glass mt-10 p-8 rounded-3xl text-center">
          {message}
        </div>
        
      )}

    </section>
    
  );
}