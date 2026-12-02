<script lang="ts">
  import { asset } from '$app/paths'
  import RouteLink from '#lib/components/RouteLink.svelte'
  import SocialLinks from '#lib/components/SocialLinks.svelte'
</script>

<style>
  header {
    border-bottom-style: solid;
    border-bottom-width: 1px;
    border-bottom-color: var(--border-color);
    padding-bottom: 1rem;
  }

  .logo {
    height: 27px;
  }

  .links-container {
    padding-top: 1rem;

    display: flex;
    justify-content: space-between;
    flex-direction: column;
  }

  @media screen and (min-width: 768px) {
    .links-container {
      align-items: center;
      flex-direction: row;
    }
  }

  :global(nav > *:not(:last-of-type)) {
    margin-right: 1rem;
  }
</style>

<header>
  <img class="logo" src={asset('logo.svg')} alt="Logo">

  <div class="links-container">
    <nav>
      <RouteLink path="/">Home</RouteLink>
      <RouteLink path="/essays">Essays</RouteLink>
      <RouteLink path="/talks">Talks</RouteLink>
      <RouteLink path="/podcast">Podcast</RouteLink>
      <RouteLink path="/projects">Projects</RouteLink>
      <RouteLink path="/communities">Communities</RouteLink>
    </nav>

    <SocialLinks />
  </div>
</header>
