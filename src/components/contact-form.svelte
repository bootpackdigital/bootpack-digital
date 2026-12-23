<script lang="ts">
  import { PUBLIC_TEST_CONTACT_FORM } from '$app/env/public';
  import { getBookingUrl } from '#lib/booking.js';
  import { trackEvent } from '#lib/analytics.js';
  import clsx from "clsx";
  import Turnstile from "./turnstile.svelte";

  const projectTypes = [
    "Website",
    "Custom web app",
    "Mobile app",
    "SEO & performance",
    "Not sure yet",
  ] as const;

  let turnstile: ReturnType<typeof Turnstile> | undefined = $state();

  let submitted = $state(false);
  let isSubmitting = $state(false);
  let errorMessage = $state("");
  let selectedProjectType = $state("");

  const handleSubmit = async (event: SubmitEvent) => {
    event.preventDefault();

    if (PUBLIC_TEST_CONTACT_FORM === "true") {
      submitted = true;
      trackEvent("contact_form_submitted");
      return;
    }

    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);
    const turnstileToken = turnstile?.consumeToken() ?? "";

    if (!turnstileToken) {
      errorMessage = "Please complete the captcha before submitting";
      trackEvent("contact_form_error", { reason: "captcha_missing" });
      return;
    }

    const rawMessage = String(formData.get("message") ?? "").trim();
    const message = selectedProjectType
      ? `Project type: ${selectedProjectType}\n\n${rawMessage}`
      : rawMessage;

    const payload = {
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      email: formData.get("email"),
      company: formData.get("company"),
      phone: formData.get("phone"),
      message,
      turnstileToken,
    };

    isSubmitting = true;
    errorMessage = "";

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        submitted = true;
        trackEvent("contact_form_submitted");
      } else {
        const data = await response.json().catch(() => ({}));
        errorMessage =
          data?.error ??
          "Oops! There was a problem submitting your form. Please try again, or email us at hey@bootpackdigital.com.";
        trackEvent("contact_form_error", { reason: "api_error", status: response.status });
        turnstile?.reset();
      }
    } catch (error) {
      console.error(error);
      errorMessage =
        "Oops! There was a problem submitting your form. Please try again, or email us at hey@bootpackdigital.com.";
      trackEvent("contact_form_error", { reason: "network_error" });
      turnstile?.reset();
    } finally {
      isSubmitting = false;
    }
  };
</script>

<form
  class={submitted ? `hidden` : `visible`}
  name="contact"
  onsubmit={handleSubmit}
>
  <fieldset class="mt-8 mb-6">
    <legend class="block mb-3 text-xs font-bold tracking-[0.16em] text-navy-700 uppercase">
      What are you looking for?
      <span class="font-normal tracking-normal text-gray-500 normal-case">(optional)</span>
    </legend>
    <div class="flex flex-wrap gap-2">
      {#each projectTypes as option (option)}
        {@const isSelected = selectedProjectType === option}
        <label
          class={clsx(
            "py-2 px-3.5 text-sm font-semibold rounded-full border transition-colors cursor-pointer",
            "focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-navy-600",
            isSelected
              ? "text-white bg-navy-700 border-navy-700 hover:bg-navy-600"
              : "text-navy-700 bg-white border-blue-200 hover:bg-blue-50 hover:border-blue-400",
          )}
        >
          <input
            bind:group={selectedProjectType}
            class="sr-only"
            name="projectType"
            type="radio"
            value={option}
          />
          {option}
        </label>
      {/each}
    </div>
  </fieldset>

  <div class="flex flex-wrap -mx-3 mb-6">
    <div class="px-3 mb-6 w-full md:mb-0 md:w-1/2">
      <label
        class="block mb-2 text-xs font-bold tracking-[0.16em] text-navy-700 uppercase"
        for="firstName"
      >
        First Name*
      </label>
      <input
        aria-required="true"
        autocomplete="given-name"
        class="block py-3 px-4 w-full text-base text-navy-800 bg-white rounded-lg border border-blue-200 appearance-none transition-colors placeholder:text-gray-400 focus:border-blue-500 focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"
        id="firstName"
        name="firstName"
        placeholder="Jane"
        required
        type="text"
      />
    </div>
    <div class="px-3 w-full md:w-1/2">
      <label
        class="block mb-2 text-xs font-bold tracking-[0.16em] text-navy-700 uppercase"
        for="lastName"
      >
        Last Name*
      </label>
      <input
        aria-required="true"
        autocomplete="family-name"
        class="block py-3 px-4 w-full text-base text-navy-800 bg-white rounded-lg border border-blue-200 appearance-none transition-colors placeholder:text-gray-400 focus:border-blue-500 focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"
        id="lastName"
        name="lastName"
        placeholder="Doe"
        required
        type="text"
      />
    </div>
  </div>
  <div class="flex flex-wrap -mx-3 mb-6">
    <div class="px-3 mb-0 w-full">
      <label
        class="block mb-2 text-xs font-bold tracking-[0.16em] text-navy-700 uppercase"
        for="email"
      >
        Email*
      </label>
      <input
        aria-required="true"
        autocomplete="email"
        class="block py-3 px-4 w-full text-base text-navy-800 bg-white rounded-lg border border-blue-200 appearance-none transition-colors placeholder:text-gray-400 focus:border-blue-500 focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"
        id="email"
        name="email"
        placeholder="jane@company.com"
        required
        type="email"
      />
    </div>
  </div>
  <div class="flex flex-wrap -mx-3 mb-6">
    <div class="px-3 mb-6 w-full md:mb-0 md:w-1/2">
      <label
        class="block mb-2 text-xs font-bold tracking-[0.16em] text-navy-700 uppercase"
        for="company"
      >
        Company
      </label>
      <input
        autocomplete="organization"
        class="block py-3 px-4 w-full text-base text-navy-800 bg-white rounded-lg border border-blue-200 appearance-none transition-colors placeholder:text-gray-400 focus:border-blue-500 focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"
        id="company"
        name="company"
        placeholder="Company Name"
        type="text"
      />
    </div>
    <div class="px-3 w-full md:w-1/2">
      <label
        class="block mb-2 text-xs font-bold tracking-[0.16em] text-navy-700 uppercase"
        for="phone"
      >
        Phone Number
      </label>
      <input
        autocomplete="tel"
        class="block py-3 px-4 w-full text-base text-navy-800 bg-white rounded-lg border border-blue-200 appearance-none transition-colors placeholder:text-gray-400 focus:border-blue-500 focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"
        id="phone"
        name="phone"
        placeholder="801-111-2222"
        type="tel"
      />
    </div>
  </div>
  <div class="flex flex-wrap -mx-3 mb-6">
    <div class="px-3 mb-6 w-full md:mb-0">
      <label
        class="block mb-2 text-xs font-bold tracking-[0.16em] text-navy-700 uppercase"
        for="message"
      >
        How Can We Help?*
      </label>
      <textarea
        aria-required="true"
        class="block py-3 px-4 w-full text-base text-navy-800 bg-white rounded-lg border border-blue-200 appearance-none transition-colors placeholder:text-gray-400 focus:border-blue-500 focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"
        id="message"
        maxlength={4900}
        name="message"
        placeholder="Please give us details about what you're trying to accomplish"
        required
        rows={5}
      ></textarea>
    </div>
  </div>
  <div class="flex justify-start mb-6 sm:justify-end">
    <Turnstile bind:this={turnstile} />
  </div>
  {#if errorMessage}
    <p class="pb-3 text-sm font-medium text-orange-700" role="alert">
      {errorMessage}
    </p>
  {/if}
  <div class="flex flex-col gap-3 items-start sm:flex-row sm:justify-between sm:items-center">
    <p class="text-sm text-gray-600">
      Direct to Michael Bonner · Replies within 1 business day · No obligation
    </p>
    <button
      class={clsx(
        "py-3 px-6 w-full text-base font-semibold text-white bg-orange-700 rounded-lg transition-colors shrink-0",
        "sm:w-auto",
        "hover:bg-orange-800",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600",
        "disabled:opacity-60 disabled:cursor-not-allowed",
      )}
      disabled={isSubmitting}
      type="submit"
    >
      {isSubmitting ? "Sending..." : "Send message"}
    </button>
  </div>
</form>
<div class={submitted ? `visible` : `hidden`}>
  <div class="p-7 mt-8 bg-blue-50 rounded-2xl border border-blue-200 sm:p-8">
    <p class="text-xs font-bold tracking-[0.16em] text-orange-700 uppercase">Message sent</p>
    <h3 class="mt-3 text-2xl font-bold tracking-tight text-navy-700">
      Thanks for reaching out!
    </h3>
    <p class="mt-3 text-base leading-7 text-gray-600">
      We'll get back to you within one business day.
    </p>
    <div class="pt-6 mt-6 border-t border-blue-200">
      <p class="text-base font-semibold text-navy-700">Want to get on the calendar now?</p>
      <p class="mt-1 text-sm leading-6 text-gray-600">
        Skip the email back-and-forth and pick a time that works for you.
      </p>
      <a
        class="inline-flex gap-2 items-center py-3 px-5 mt-4 text-base font-semibold text-white bg-navy-700 rounded-lg transition-colors hover:bg-navy-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600"
        href={getBookingUrl("contact_thanks")}
        onclick={() => trackEvent("book_call_clicked", { source: "contact_thanks" })}
        rel="noopener noreferrer"
        target="_blank"
      >
        Book a 30-minute call
        <span class="sr-only"> (opens a new tab)</span>
      </a>
    </div>
  </div>
</div>
