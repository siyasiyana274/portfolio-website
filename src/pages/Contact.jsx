import { useRef } from "react"

import emailjs from "@emailjs/browser"

function Contact() {

  const form = useRef()

  const sendEmail = (e) => {

    e.preventDefault()

    emailjs.sendForm(
  "service_m88870a",
  "template_2t5bpy9",
  form.current,
  "h9T6Iz_mM8Y5rO5i_"
)
.then((result) => {

  console.log(result.text)

  alert("Message Sent Successfully!")

})
.catch((error) => {

  console.log(error.text)

  alert(error.text)

})

  }

  return (

    <section className="page">

      <h2>Contact Me</h2>

      <form ref={form} onSubmit={sendEmail}>

        <input
          type="text"
          name="from_name"
          placeholder="Your Name"
          required
        />

        <input
          type="email"
          name="from_email"
          placeholder="Your Email"
          required
        />

        <textarea
          name="message"
          placeholder="Message"
          required
        ></textarea>

        <button type="submit">
          Send Message
        </button>

      </form>

    </section>

  )
}

export default Contact