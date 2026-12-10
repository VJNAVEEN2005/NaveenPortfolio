import React, { useRef } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin } from "lucide-react";
import { SectionTitle, Tape, reveal } from "./ui/Sketch";

const ContactMe = () => {
  const form = useRef();

  const handleSendEmail = (e) => {
    e.preventDefault();

    // Get form values
    const formData = new FormData(form.current);
    const name = formData.get("user_name");
    const email = formData.get("user_email");
    const message = formData.get("message");

    // Construct mailto link
    const recipientEmail = "vjnaveen2005@gmail.com";
    const subject = `Portfolio Contact from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;

    // Open email client
    window.location.href = `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const field =
    "w-full border-b-2 border-ink/20 bg-transparent py-2 text-lg text-ink outline-none transition-colors placeholder:text-ink-soft/60 focus:border-terra";

  return (
    <section className="relative z-10 py-20 md:pt-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle note="say hi">Let's connect</SectionTitle>

        <div className="mt-12 grid items-start gap-12 md:grid-cols-[1.4fr_1fr]">
          <motion.form
            {...reveal}
            ref={form}
            onSubmit={handleSendEmail}
            className="relative flex -rotate-[0.3deg] flex-col gap-6 bg-card p-7 shadow-[0_12px_30px_rgba(42,39,35,0.10)] md:p-10"
          >
            <label className="flex flex-col">
              <span className="font-hand text-2xl text-ocean">your name</span>
              <input type="text" name="user_name" required className={field} placeholder="Your name" />
            </label>
            <label className="flex flex-col">
              <span className="font-hand text-2xl text-ocean">your email</span>
              <input type="email" name="user_email" required className={field} placeholder="yourname@example.com" />
            </label>
            <label className="flex flex-col">
              <span className="font-hand text-2xl text-ocean">your message</span>
              <textarea name="message" required rows={5} className={`${field} resize-none`} placeholder="Hi Naveen, ..." />
            </label>
            <div className="flex items-center gap-6">
              <button type="submit" className="cursor-pointer rounded-full bg-ink px-6 py-3 font-semibold text-paper transition hover:bg-terra">
                Send message
              </button>
              <button type="reset" className="cursor-pointer text-ink-soft underline underline-offset-4 hover:text-ink">
                Reset
              </button>
            </div>
          </motion.form>

          <motion.div {...reveal} className="relative rotate-[1deg] bg-blush p-7 shadow-sm">
            <Tape className="-top-3 left-8 -rotate-3" />
            <h3 className="font-hand text-4xl font-bold text-terra">get in touch</h3>
            <p className="mt-2 leading-relaxed text-ink">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of
              your visions.
            </p>
            <div className="mt-6 flex flex-col gap-3 text-ink">
              <a href="mailto:vjnaveen2005@gmail.com" className="flex items-center gap-3 hover:text-terra">
                <Mail size={18} className="text-terra" /> vjnaveen2005@gmail.com
              </a>
              <span className="flex items-center gap-3">
                <MapPin size={18} className="text-terra" /> India
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactMe;
