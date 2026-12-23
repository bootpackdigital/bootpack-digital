<script lang="ts">
  import { resolve } from "$app/paths";
  import { resolveRoute } from "#lib/resolve-route.js";
  import { page } from "$app/state";
  import BootpackHorizontal from "../images/bootpack-horizontal.svg";
  import MobileNav from "./mobile-nav.svelte";

  import { navLinks } from "../lib/nav-links";

  const desktopNavLinks = navLinks.filter((link) => link.url !== "/");
</script>

<header
  class="sticky top-0 z-20 py-2 px-6 mx-auto w-full bg-white shadow-md lg:shadow-none"
>
  <div class="flex gap-2 justify-between items-center w-full 2xl:px-4">
    <div class="flex justify-between items-center w-full">
      <a
        class="py-2 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-600"
        href={resolve("/")}
        title="Bootpack Digital home page"
      >
        <img
          alt="Bootpack Digital"
          height="45"
          width="218"
          src={BootpackHorizontal}
        /></a
      >

      <nav aria-label="Main navigation" class="hidden items-center lg:flex">
        {#each desktopNavLinks as link (link.url)}
          {#if link.url === "/contact"}
            <a
              aria-current={page.url.pathname === link.url ? "page" : undefined}
              class="py-2 px-4 ml-3 text-base font-semibold text-white bg-orange-700 rounded-lg transition-colors hover:bg-orange-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600"
              href={resolveRoute(link.url)}
            >
              {link.label}
            </a>
          {:else}
            <a
              aria-current={page.url.pathname === link.url ? "page" : undefined}
              class={`px-3 text-lg font-semibold text-navy-500 rounded-sm hover:underline hover:decoration-blue-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-600 ${
                page.url.pathname === link.url &&
                "underline decoration-blue-200 hover:decoration-blue-400"
              }`}
              href={resolveRoute(link.url)}
            >
              {link.label}
            </a>
          {/if}
        {/each}
      </nav>
    </div>

    <MobileNav />
  </div>
</header>
