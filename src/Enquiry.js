import React from 'react'

function Enquiry() {
  return (
    <div>
          <section id="contact" class="container my-5">
        <h2 class="text-center mb-4 text-black">Inquiry Form</h2>
        <form class="p-4 shadow rounded bg-white ">
            <div class="row ">
                <div class="col-md-6">
                    <label for="name" class="form-label text-info">First Name</label>
                    <input type="text" class="form-control" id="name" placeholder="Enter First Name" required/>
                </div>
                <div class="col-md-6">
                    <label for="lastname" class="form-label text-info">Last Name</label>
                    <input type="text" class="form-control" id="lastname" placeholder="Enter Last Name" required/>
                </div>
                <div class="col-md-6">
                    <label for="email" class="form-label text-info">Email</label>
                    <input type="email" class="form-control" id="email" placeholder="Enter the mail" required/>
                </div>
                <div class="col-md-6">
                    <label for="phone" class="form-label text-info">Phone Number</label>
                    <input type="tel" class="form-control" id="phone" placeholder="+91-XXXXXXXXXX" required/>
                </div>
                <div class="col-12">
                    <label for="message" class="form-label text-info">Message</label>
                    <textarea class="form-control" id="message" rows="4" placeholder="Enter your message here..."
                        required></textarea>
                </div>
                <div class="col-12">
                    <label for="subject" class="form-label text-info">Subject</label>
                    <select id="subject" class="form-select" required>
                        <option value="general">General Inquiry</option>
                        <option value="feedback">Feedback</option>
                        <option value="support">Support</option>
                    </select>
                </div>
                <div class="col-12">
                    <label for="file" class="form-label text-info">Upload File</label>
                    <input type="file" class="form-control" id="file" accept=".jpg,.jpeg,.png,.pdf" required/>
                </div>
                <div class="col-12 text-center">
                    <button type="submit" class="btn btn-info px-5 mt-3">Submit</button>
                </div>
            </div>
        </form>
    </section>

    </div>
  )
}

export default Enquiry
