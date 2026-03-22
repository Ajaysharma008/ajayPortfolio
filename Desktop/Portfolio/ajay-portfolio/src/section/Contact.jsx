import { motion } from "framer-motion";
import { useState } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {

  const [sent, setSent] = useState(false);

  const submitForm = (e) => {

    e.preventDefault();

    emailjs.sendForm(

      "service_2htjlxf",
      "template_sj6n0g3",

      e.target,

      "BZIBHD2BMyLPHdsb2"

    )

    .then(() => {

      setSent(true);

      setTimeout(() => setSent(false), 3000);

      e.target.reset();

    })

    .catch((error) => {

      console.log(error);

      alert("Failed to send message");

    });

  };



  return (

    <section id="contact" className="relative py-24 bg-[#020617] overflow-hidden">

      <div className="max-w-6xl mx-auto px-6 relative z-10">

        {/* Heading */}
        <motion.div

          initial={{ opacity: 0, y: 40 }}

          whileInView={{ opacity: 1, y: 0 }}

          className="text-center mb-14"

        >

          <h2 className="text-4xl font-bold text-gray-200">

            Contact <span className="text-sky-400">Me</span>

          </h2>

          <p className="text-gray-400 mt-3">

            Let’s build something amazing together

          </p>

        </motion.div>



        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* left image */}
          <motion.div

            initial={{ opacity: 0, x: -40 }}

            whileInView={{ opacity: 1, x: 0 }}

            animate={{ y: [0, -15, 0] }}

            transition={{ repeat: Infinity, duration: 5 }}

            className="flex justify-center"

          >

            <img

              src="https://cdn.dribbble.com/users/1162077/screenshots/3848914/programmer.gif"

              alt="contact"

              className="w-[90%] max-w-md rounded-xl"

            />

          </motion.div>



          {/* form */}
          <motion.form

            onSubmit={submitForm}

            initial={{ opacity: 0, x: 40 }}

            whileInView={{ opacity: 1, x: 0 }}

            className="relative p-8 rounded-2xl border border-gray-800 bg-[#0f172a] space-y-6"

          >



            <input

              name="user_name"

              placeholder="Your Name"

              required

              className="w-full p-3 rounded bg-gray-800 text-white"

            />



            <input

              name="user_email"

              placeholder="Your Email"

              type="email"

              required

              className="w-full p-3 rounded bg-gray-800 text-white"

            />



            <textarea

              name="message"

              placeholder="Your Message"

              rows="4"

              required

              className="w-full p-3 rounded bg-gray-800 text-white"

            />



            <button

              className="w-full py-3 rounded-lg bg-gradient-to-r from-sky-400 to-cyan-300 text-black font-semibold"

            >

              Send Message

            </button>



            {sent && (

              <motion.div

                initial={{ opacity: 0 }}

                animate={{ opacity: 1 }}

                className="text-center text-sky-400 font-semibold"

              >

                Message Sent Successfully

              </motion.div>

            )}



          </motion.form>

        </div>

      </div>

    </section>

  );

}