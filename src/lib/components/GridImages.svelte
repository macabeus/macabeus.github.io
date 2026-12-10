<script lang="ts">
  let { images, columns }: {
    images: Array<{ src: string, alt: string, caption: string }>,
    /** Lays the images out in rows of this many, all cropped to the same shape. Left out, they share a single row */
    columns?: number,
  } = $props()

  let showCaption: number | null = $state(null)
</script>

<style>
  div {
    display: flex;
    position: relative;
    width: 100vw;
    left: 50%;
    margin-left: -50vw;
    margin-top: 100px;
  }

  div.grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
  }

  @media screen and (min-width: 640px) {
    div.grid {
      grid-template-columns: repeat(var(--columns), 1fr);
    }
  }

  figure {
    position: relative;
    margin: 0;
  }

  .grid img {
    display: block;
    aspect-ratio: 3 / 2;
    object-fit: cover;
    object-position: top;
  }

  img {
    width: 100%;
    filter: grayscale(1);
    transition: all 250ms ease-out 0s;
  }

  img:hover {
    filter: grayscale(0);
  }

  figcaption {
    pointer-events: none;

    position: absolute;
    top: 0;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;

    transition: all 0.3s ease-in-out 0s;
    opacity: 0;
  }

  figcaption.show {
    opacity: 1;
  }

  figcaption span {
    background-color: white;
    width: 75%;
    padding: 10px 25px;
    text-align: center;
  }
</style>

<div class:grid={columns !== undefined} style:--columns={columns}>
  {#each images as image, index (image.src)}
    <figure>
      <img
        src={image.src}
        alt={image.alt}
        onfocus={() => { showCaption = index }}
        onmouseover={() => { showCaption = index }}
        onmouseout={() => { showCaption = null }}
        onblur={() => { showCaption = null }}
      >

      <figcaption class:show={showCaption === index}>
        <span>
          {image.caption}
        </span>
      </figcaption>
    </figure>
  {/each}
</div>
