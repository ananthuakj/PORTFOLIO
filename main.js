


        // Mobile menu toggle
        function toggleMobileMenu() {
          const menu = document.getElementById('mobile-menu');
          if (!menu) return;
          menu.classList.toggle('hidden');
        }

        // Form Validation & Handling (uses EmailJS)
        document.getElementById('contactForm').addEventListener('submit', function(e) {
          e.preventDefault();

          const form = this;
          const nameEl = document.getElementById('name');
          const emailEl = document.getElementById('email');
          const messageEl = document.getElementById('message');
          const subjectEl = document.getElementById('subject');

          // Reset errors (and restore default messages)
          const nameErrEl = document.getElementById('nameError');
          nameErrEl.classList.add('hidden');
          nameErrEl.textContent = 'Name is required';
          const emailErrEl = document.getElementById('emailError');
          emailErrEl.classList.add('hidden');
          emailErrEl.textContent = 'Valid email is required';
          const messageErrEl = document.getElementById('messageError');
          messageErrEl.classList.add('hidden');
          messageErrEl.textContent = 'Message is required';
          document.getElementById('formError').classList.add('hidden');
          document.getElementById('formSuccess').classList.add('hidden');

          const name = nameEl.value.trim();
          const email = emailEl.value.trim();
          const message = messageEl.value.trim();
          const subject = subjectEl ? subjectEl.value.trim() : '';
          let isValid = true;

          // Validation rules
          // Name: required and must not contain digits or invalid symbols
          const nameRegex = /^[A-Za-z\s.'-]+$/;
          if (name === '') {
            nameErrEl.textContent = 'Name is required';
            nameErrEl.classList.remove('hidden');
            isValid = false;
          } else if (!nameRegex.test(name)) {
            nameErrEl.textContent = 'Name can only contain letters, spaces, apostrophes, dots and hyphens.';
            nameErrEl.classList.remove('hidden');
            isValid = false;
          }

          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(email)) {
            document.getElementById('emailError').classList.remove('hidden');
            isValid = false;
          }

          if (message === '') {
            document.getElementById('messageError').classList.remove('hidden');
            isValid = false;
          }
          // If valid, send via EmailJS
          if (isValid) {
            const btn = document.getElementById('submitBtn');
            const originalContent = btn.innerHTML;

            btn.innerHTML = '⏳ Sending...';
            btn.disabled = true;

            // Log form data for debugging
            console.log('Contact form payload:', { name, email, message });

            const subjectEl = document.getElementById('subject');
            const subject = subjectEl ? subjectEl.value.trim() : '';

            // Check EmailJS availability (send function)
            if (!window.emailjs || typeof emailjs.send !== 'function') {
              console.error('EmailJS not loaded or unavailable');
              document.getElementById('formError').textContent = 'Messaging service is unavailable. Please try again later.';
              document.getElementById('formError').classList.remove('hidden');
              btn.innerHTML = originalContent;
              btn.disabled = false;
              return;
            }

            // Build template parameters with common aliases so templates receive the fields
            const templateParams = {
              // name aliases
              user_name: name,
              from_name: name,
              name: name,
              sender_name: name,
              from: name,

              // email aliases
              user_email: email,
              email: email,
              reply_to: email,
              from_email: email,

              // subject (multiple aliases)
              subject: subject || `Contact from ${name}`,
              email_subject: subject || `Contact from ${name}`,
              subject_line: subject || `Contact from ${name}`,
              mail_subject: subject || `Contact from ${name}`,

              // message aliases
              message: message,
              text: message,
              message_html: message,
              message_plain: message
            };

            console.log('EmailJS templateParams:', templateParams);

            // Send using explicit params
            emailjs.send('service_554tuuj', 'template_d504vgn', templateParams)
              .then(() => {
                document.getElementById('contactForm').reset();
                document.getElementById('formSuccess').classList.remove('hidden');
                document.getElementById('formError').classList.add('hidden');

                btn.innerHTML = originalContent;
                btn.disabled = false;

                // Hide success after 5s
                setTimeout(() => {
                  document.getElementById('formSuccess').classList.add('hidden');
                }, 5000);
              })
              .catch((err) => {
                console.error('EmailJS error:', err);
                let errMsg = 'Failed to send message. Please try again later.';
                try {
                  if (err && err.status) errMsg = `Failed to send (status ${err.status}). Please try again later.`;
                  else if (err && err.text) errMsg = err.text;
                } catch (e) {
                  // fallback
                }
                document.getElementById('formError').textContent = errMsg;
                document.getElementById('formError').classList.remove('hidden');

                btn.innerHTML = originalContent;
                btn.disabled = false;
              });
          }
        }
      );