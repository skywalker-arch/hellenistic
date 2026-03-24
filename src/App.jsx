import { motion } from "framer-motion";
import profile from "./assets/profile.jpg";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fbc2eb] via-[#a6c1ee] to-[#fad0c4] flex items-center justify-center px-4 relative overflow-hidden">
      {/* Animated Blobs */}
      <motion.div
        animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
        transition={{ repeat: Infinity, duration: 8 }}
        className="absolute w-80 h-80 bg-pink-400 opacity-30 blur-3xl rounded-full top-[-50px] left-[-50px]"
      />
      <motion.div
        animate={{ x: [0, -40, 0], y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 10 }}
        className="absolute w-80 h-80 bg-purple-400 opacity-30 blur-3xl rounded-full bottom-[-50px] right-[-50px]"
      />

      {/* Main Glass Card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="backdrop-blur-xl bg-white/30 border border-white/40 shadow-2xl rounded-3xl p-10 max-w-3xl w-full text-center relative z-10"
      >
        {/* Profile */}
        <motion.img
          src={profile}
          alt="Hellen"
          whileHover={{ scale: 1.1 }}
          className="w-28 h-28 rounded-full mx-auto object-cover border-4 border-white shadow-lg"
        />

        {/* Name */}
        <h1 className="text-5xl font-extrabold mt-6 bg-gradient-to-r from-pink-600 to-indigo-600 bg-clip-text text-transparent">
          Hellen ✨
        </h1>

        {/* Tagline */}
        <p className="mt-4 text-gray-700">
          Building Efficient,Scalable and Impactful Digital Solutions 💻
        </p>

        {/* Social Proof */}
        <div className="flex flex-col items-center justify-center space-y-4">
          {/* GitHub Link */}
          <a
            href="https://github.com/skywalker-arch"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-6 py-3 font-semibold rounded-lg hover:bg-gray-800 transition"
          >
            <img
              src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/github.svg"
              alt="GitHub"
              className="w-6 h-6 text-black"
            />
            GitHub
          </a>

          {/* LinkedIn Link */}
          <a
            href="https://www.linkedin.com/in/hellen-kerubo-b7b619352"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-6 py-3  bg-blue-700 text-white font-semibold rounded-lg hover:bg-blue-600 transition"
          >
            <imgo
          
              src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/linkedin.svg"
              alt="LinkedIn"
              className="w-6 h-6"
            />
            LinkedIn
          </a>
        </div>

        {/* CTA Buttons */}
        <div className="flex justify-center gap-4 mt-8">
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="px-6 py-3 rounded-full bg-black text-white shadow-lg"
          >
            Work With Me
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            className="px-6 py-3 rounded-full bg-white/70 backdrop-blur"
          >
            View Projects
          </motion.button>
        </div>

        {/* Skills / Services */}
        <div className="grid md:grid-cols-3 gap-4 mt-10">
          {["Responsive Web Design", "Interactive UI", "Web Development"].map(
            (item, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="bg-white/40 backdrop-blur rounded-xl p-4 shadow-md"
              >
                {item}
              </motion.div>
            ),
          )}
        </div>

        {/* Testimonial / Authority */}
        <div className="mt-10 p-4 bg-white/40 backdrop-blur rounded-xl text-sm text-gray-700">
          Building Tech.Creating Digital Experiences.
        </div>
      </motion.div>
    </div>
  );
}
