import React, { useRef, useState, useEffect } from "react";
import emailjs from '@emailjs/browser';
import { motion, useInView, useAnimation } from "framer-motion";

export const Contact = () => {
  const form = useRef();
  const leftDivRef = useRef(null);
  const rightDivRef = useRef(null);

  const leftControls = useAnimation();
  const rightControls = useAnimation();

  const isLeftInView = useInView(leftDivRef, { once: false });
  const isRightInView = useInView(rightDivRef, { once: false });

  useEffect(() => {
    if (isLeftInView) {
      leftControls.start({ x: 0, opacity: 1 });
    } else {
      leftControls.start({ x: -100, opacity: 0 });
    }
  }, [isLeftInView, leftControls]);

  useEffect(() => {
    if (isRightInView) {
      rightControls.start({ x: 0, opacity: 1 });
    } else {
      rightControls.start({ x: 100, opacity: 0 });
    }
  }, [isRightInView, rightControls]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_e7hiozw', 'template_86xlvi7', form.current, {
        publicKey: 'XtOBM1K6ridCSUnVR',
      })
      .then(
        () => {
          setFormData({
            name: "",
            email: "",
            message: "",
          });
          alert("Submit Successful");
        },
        (error) => {
          console.log('FAILED...', error.text);
        }
      );
  };

  return (
    <div
      id="contact"
      className="mt-20 bg-transparent text-[#fff]"
    >
      <div className="flex items-center gap-4 mb-12">
        <h1 className="text-5xl font-bold">&lt;Contact me/&gt;</h1>
        <p className="w-sm border-2 border-white"></p>
      </div>
      <div className="flex items-start justify-evenly flex-wrap gap-5">
        <motion.div
          ref={leftDivRef}
          className="flex flex-col items-center gap-4 h-[250] w-[250px]"
          initial={{ x: -100, opacity: 0 }}
          animate={leftControls}
          transition={{ duration: 0.8 }}
        >
          <img
            src="https://uiverse.io/astronaut.png"
            alt="Astronaut"
            className="w-[550px] [h-550px]"
          />
          <div className="flex items-center gap-4">
            <a
              href="https://www.linkedin.com/in/devendra-saini-dev78/"
              target="_blank"
              rel="noopener noreferrer"
              className="transform transition-transform hover:scale-110 hover:rotate-6"
            >
              <img
                src="https://cdn-icons-png.flaticon.com/512/174/174857.png"
                alt="LinkedIn"
                className="w-10 h-10"
              />
            </a>
            <a
              href="https://github.com/Devendra-Saini7878"
              target="_blank"
              rel="noopener noreferrer"
              className="transform transition-transform hover:scale-110 hover:rotate-6"
            >
              <img
                src="https://cdn-icons-png.flaticon.com/512/25/25231.png"
                alt="GitHub"
                className="w-10 h-10"
              />
            </a>
            <a
              href="https://x.com/devusaini159"
              target="_blank"
              rel="noopener noreferrer"
              className="transform transition-transform hover:scale-110 hover:rotate-6"
            >
              <img
                src="https://cdn-icons-png.flaticon.com/512/733/733579.png"
                alt="Twitter"
                className="w-10 h-10"
              />
            </a>
          </div>
        </motion.div>
        <motion.form
          ref={(el) => {
            form.current = el;
            rightDivRef.current = el;
          }}
          onSubmit={sendEmail}
          className="flex flex-col gap-8 h-[550px] w-[500px] p-4 rounded-lg"
          initial={{ x: 100, opacity: 0 }}
          animate={rightControls}
          transition={{ duration: 0.8 }}
        >
          <div className="flex justify-between">
            <label className="text-xl" htmlFor="name">
              Name:
            </label>
            <input
              className="w-3/4 text-black bg-[#fff] outline-0 p-2 rounded-lg"
              type="text"
              id="name"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="flex justify-between">
            <label className="text-xl" htmlFor="email">
              Email:
            </label>
            <input
              className="text-black bg-[#fff] outline-none w-3/4 p-2 rounded-lg"
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="flex justify-between">
            <label className="text-xl" htmlFor="message">
              Message:
            </label>
            <textarea
              className="h-[200px] w-3/4 text-black outline-0 bg-[#fff] p-2 rounded-lg"
              id="message"
              name="message"
              placeholder="Enter your message"
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>
          <button
            className="bg-[#41295E] h-[40px] w-[120px] px-8 py-auto mx-29 flex items-center justify-between text-white rounded-lg hover:bg-[#6A4C93] transition duration-300 ease-in-out"
            type="submit"
          >
            Submit
          </button>
        </motion.form>
      </div>
    </div>
  );
};

export default Contact;
