/* ============================================
   CROSSFIT TROY — Wix Velo Page Code
   ============================================
   HOW TO USE:
   1. In Wix Editor, enable "Dev Mode" (top menu bar)
   2. Click on the page in the left panel
   3. Open the code panel at the bottom
   4. Paste this code into the Page Code section
   5. Make sure your Wix elements have matching IDs
      (set via Properties panel in the Editor)

   ELEMENT ID MAPPING — Set these IDs on your Wix elements:
   --------------------------------------------------------
   Buttons:
     #bookTrialBtn     → "Book Free Trial" button(s)
     #exploreProgramsBtn → "Explore Programs" button
     #getStartedBtn    → Nav "Get Started" button
     #memberLoginBtn   → "Member Login" button

   Pricing Buttons:
     #basicPlanBtn     → Basic plan "Get Started"
     #standardPlanBtn  → Standard plan "Join Now"
     #premiumPlanBtn   → Premium plan "Go Premium"

   Stats (Text elements):
     #statMembers      → Members count text
     #statCoaches      → Coaches count text
     #statClasses      → Classes/Week count text
     #statYears        → Years Strong count text

   Schedule (Repeater or container):
     #scheduleTabs     → Container with day buttons
     #monTab, #tueTab, #wedTab, #thuTab, #friTab, #satTab, #sunTab
     #monPanel, #tuePanel, #wedPanel, #thuPanel, #friPanel, #satPanel, #sunPanel

   Contact Form (Wix Form or custom inputs):
     #formName         → Name input
     #formEmail        → Email input
     #formPhone        → Phone input
     #formClass        → Class dropdown
     #formMessage      → Message textarea
     #formSubmitBtn    → Submit button
     #formSuccess      → Success message (hidden by default)
     #nameError, #emailError, #phoneError, #messageError → error texts

   Sections (for scroll-to):
     #heroSection, #aboutSection, #programsSection,
     #pricingSection, #scheduleSection, #contactSection
   ============================================ */

// ---- StreamFit Config ----
// Fill these in once you have your StreamFit account
const STREAMFIT_CONFIG = {
  enabled: false,
  gymId: 'YOUR_GYM_ID',
  memberPortalUrl: '',
  bookTrialUrl: '',
  signupBaseUrl: '',
  scheduleWidgetId: '',
  leadCaptureEndpoint: '',
};

$w.onReady(function () {

  // ============================================
  // 1. ANIMATED COUNTERS
  // ============================================
  // Animates stat numbers from 0 to target when they come into view
  function animateCounter(elementId, target, suffix) {
    var el = $w('#' + elementId);
    if (!el) return;

    var duration = 2000;
    var stepTime = 16;
    var steps = duration / stepTime;
    var stepValue = target / steps;
    var current = 0;
    suffix = suffix || '';

    var interval = setInterval(function () {
      current += stepValue;
      if (current >= target) {
        current = target;
        clearInterval(interval);
      }
      el.text = Math.floor(current) + suffix;
    }, stepTime);
  }

  // Trigger counters when hero section is in view
  // Wix doesn't have IntersectionObserver via Velo, so we start on page load
  setTimeout(function () {
    animateCounter('statMembers', 500, '+');
    animateCounter('statCoaches', 15, '+');
    animateCounter('statClasses', 30, '+');
    animateCounter('statYears', 8, '');
  }, 500);


  // ============================================
  // 2. SCHEDULE TABS
  // ============================================
  var days = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
  var activeDay = 'mon';

  function switchDay(day) {
    days.forEach(function (d) {
      var tab = $w('#' + d + 'Tab');
      var panel = $w('#' + d + 'Panel');

      if (tab) {
        if (d === day) {
          tab.style.color = '#e63946';
          tab.style.fontWeight = '700';
        } else {
          tab.style.color = '#888';
          tab.style.fontWeight = '600';
        }
      }
      if (panel) {
        if (d === day) {
          panel.show('fade');
        } else {
          panel.hide('fade');
        }
      }
    });
    activeDay = day;
  }

  // Attach tab click handlers
  days.forEach(function (day) {
    var tab = $w('#' + day + 'Tab');
    if (tab) {
      tab.onClick(function () {
        switchDay(day);
      });
    }
  });

  // Initialize default tab
  switchDay('mon');


  // ============================================
  // 3. CONTACT FORM VALIDATION
  // ============================================
  function validateField(inputId, errorId, rules) {
    var input = $w('#' + inputId);
    var errorEl = $w('#' + errorId);
    if (!input || !errorEl) return true;

    var value = (input.value || '').trim();
    var message = '';

    if (rules.required && !value) {
      message = rules.label + ' is required';
    } else if (rules.email && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      message = 'Please enter a valid email';
    } else if (rules.phone && value && !/^[\d\s()+\-]{7,}$/.test(value)) {
      message = 'Please enter a valid phone number';
    }

    errorEl.text = message;
    if (message) {
      input.style.borderColor = '#e63946';
    } else {
      input.style.borderColor = 'rgba(255,255,255,.07)';
    }
    return !message;
  }

  var formFields = {
    name:    { inputId: 'formName',    errorId: 'nameError',    rules: { required: true, label: 'Name' } },
    email:   { inputId: 'formEmail',   errorId: 'emailError',   rules: { required: true, email: true, label: 'Email' } },
    phone:   { inputId: 'formPhone',   errorId: 'phoneError',   rules: { phone: true, label: 'Phone' } },
    message: { inputId: 'formMessage', errorId: 'messageError', rules: { required: true, label: 'Message' } },
  };

  // Live validation on blur
  Object.keys(formFields).forEach(function (key) {
    var f = formFields[key];
    var input = $w('#' + f.inputId);
    if (input) {
      input.onBlur(function () {
        validateField(f.inputId, f.errorId, f.rules);
      });
      input.onChange(function () {
        validateField(f.inputId, f.errorId, f.rules);
      });
    }
  });

  // Submit handler
  var submitBtn = $w('#formSubmitBtn');
  if (submitBtn) {
    submitBtn.onClick(function () {
      var valid = true;
      Object.keys(formFields).forEach(function (key) {
        var f = formFields[key];
        if (!validateField(f.inputId, f.errorId, f.rules)) {
          valid = false;
        }
      });

      if (!valid) return;

      // Show loading state
      submitBtn.label = 'Sending...';
      submitBtn.disable();

      // Simulate send (replace with actual backend/Wix form submission)
      setTimeout(function () {
        submitBtn.label = 'Send Message';
        submitBtn.enable();

        // Show success message
        var successEl = $w('#formSuccess');
        if (successEl) {
          successEl.show('fade');
          setTimeout(function () { successEl.hide('fade'); }, 5000);
        }

        // Reset form
        Object.keys(formFields).forEach(function (key) {
          var f = formFields[key];
          var input = $w('#' + f.inputId);
          var errorEl = $w('#' + f.errorId);
          if (input) input.value = '';
          if (errorEl) errorEl.text = '';
        });

        // StreamFit lead capture
        if (STREAMFIT_CONFIG.enabled && STREAMFIT_CONFIG.leadCaptureEndpoint) {
          fetch(STREAMFIT_CONFIG.leadCaptureEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              name: $w('#formName').value,
              email: $w('#formEmail').value,
              phone: $w('#formPhone').value,
              preferred_class: $w('#formClass').value,
              message: $w('#formMessage').value,
              source: 'website-contact-form',
            }),
          }).catch(function () { /* silent fail */ });
        }
      }, 1200);
    });
  }


  // ============================================
  // 4. SCROLL-TO NAVIGATION
  // ============================================
  // Wire up any buttons that should scroll to sections
  var scrollMap = {
    'bookTrialBtn': 'contactSection',
    'exploreProgramsBtn': 'programsSection',
    'getStartedBtn': 'contactSection',
  };

  Object.keys(scrollMap).forEach(function (btnId) {
    var btn = $w('#' + btnId);
    if (btn) {
      btn.onClick(function () {
        var section = $w('#' + scrollMap[btnId]);
        if (section) section.scrollTo();
      });
    }
  });


  // ============================================
  // 5. STREAMFIT INTEGRATION
  // ============================================
  function initStreamFit() {
    if (!STREAMFIT_CONFIG.enabled) return;

    // Member Login
    var loginBtn = $w('#memberLoginBtn');
    if (loginBtn && STREAMFIT_CONFIG.memberPortalUrl) {
      loginBtn.onClick(function () {
        $w('#memberLoginBtn').link = STREAMFIT_CONFIG.memberPortalUrl;
        $w('#memberLoginBtn').target = '_blank';
      });
    }

    // Book Trial buttons
    var trialBtn = $w('#bookTrialBtn');
    if (trialBtn && STREAMFIT_CONFIG.bookTrialUrl) {
      trialBtn.onClick(function () {
        // Opens StreamFit booking in new tab
        var url = STREAMFIT_CONFIG.bookTrialUrl;
        // Wix Velo: use wixLocation for navigation
        import('wix-location').then(function (wixLocation) {
          wixLocation.to(url);
        });
      });
    }

    // Signup buttons
    var planBtns = {
      basicPlanBtn: 'basic',
      standardPlanBtn: 'standard',
      premiumPlanBtn: 'premium',
    };
    Object.keys(planBtns).forEach(function (btnId) {
      var btn = $w('#' + btnId);
      if (btn && STREAMFIT_CONFIG.signupBaseUrl) {
        btn.onClick(function () {
          var url = STREAMFIT_CONFIG.signupBaseUrl + '?plan=' + planBtns[btnId];
          import('wix-location').then(function (wixLocation) {
            wixLocation.to(url);
          });
        });
      }
    });
  }

  initStreamFit();

});
