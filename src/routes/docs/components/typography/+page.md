---
title: Typography
description: Styles for headings, paragraphs, lists, etc.
---

We do not ship any typography styles by default. This page is an example of how you can use utility classes to style your text.

```svelte run
<div>
  <h1 class="text-4xl font-bold tracking-tight text-balance">
    Taxing Laughter: The Joke Tax Chronicles
  </h1>
  <p class="mt-6 text-xl text-muted-foreground">
    Once upon a time, in a far-off land, there was a very lazy king who spent all day lounging on
    his throne. One day, his advisors came to him with a problem: the kingdom was running out of
    money.
  </p>
  <h2 class="mt-10 border-b pb-2 text-3xl font-bold tracking-tight">The King's Plan</h2>
  <p class="mt-6 leading-7">
    The king thought long and hard, and finally came up with
    <a
      href="/"
      class="underline decoration-2 underline-offset-4 hover:bg-primary hover:text-primary-foreground"
    >
      a brilliant plan
    </a>: he would tax the jokes in the kingdom.
  </p>
  <blockquote class="mt-6 rounded-lg border bg-secondary px-5 py-4 text-secondary-foreground">
    "After all," he said, "everyone enjoys a good joke, so it's only fair that they should pay for
    the privilege."
  </blockquote>
  <h3 class="mt-8 text-2xl font-bold tracking-tight">The Joke Tax</h3>
  <p class="mt-6 leading-7">
    The king's subjects were not amused. They grumbled and complained, but the king was firm:
  </p>
  <ul class="my-6 ml-6 list-[square] space-y-2">
    <li>1st level of puns: 5 gold coins</li>
    <li>2nd level of jokes: 10 gold coins</li>
    <li>3rd level of one-liners: 20 gold coins</li>
  </ul>
  <p class="mt-6 leading-7">
    As a result, people stopped telling jokes, and the kingdom fell into a gloom. But there was one
    person who refused to let the king's foolishness get him down: a court jester named Jokester.
  </p>
  <h3 class="mt-8 text-2xl font-bold tracking-tight">Jokester's Revolt</h3>
  <p class="mt-6 leading-7">
    Jokester began sneaking into the castle in the middle of the night and leaving jokes all over
    the place: under the king's pillow, in his soup, even in the royal toilet. The king was furious,
    but he couldn't seem to stop Jokester.
  </p>
  <p class="mt-6 leading-7">
    And then, one day, the people of the kingdom discovered that the jokes left by Jokester were so
    funny that they couldn't help but laugh. And once they started laughing, they couldn't stop.
  </p>
  <h3 class="mt-8 text-2xl font-bold tracking-tight">The People's Rebellion</h3>
  <p class="mt-6 leading-7">
    The people of the kingdom, feeling uplifted by the laughter, started to tell jokes and puns
    again, and soon the entire kingdom was in on the joke.
  </p>
  <div class="my-6 w-full overflow-x-auto rounded-lg border bg-card">
    <table class="w-full text-left">
      <thead class="border-b bg-primary text-primary-foreground">
        <tr>
          <th class="px-4 py-2 font-bold">King's Treasury</th>
          <th class="px-4 py-2 font-bold">People's happiness</th>
        </tr>
      </thead>
      <tbody class="divide-y">
        <tr>
          <td class="px-4 py-2">Empty</td>
          <td class="px-4 py-2">Overflowing</td>
        </tr>
        <tr>
          <td class="px-4 py-2">Modest</td>
          <td class="px-4 py-2">Satisfied</td>
        </tr>
        <tr>
          <td class="px-4 py-2">Full</td>
          <td class="px-4 py-2">Ecstatic</td>
        </tr>
      </tbody>
    </table>
  </div>
  <p class="mt-6 leading-7">
    The king, seeing how much happier his subjects were, realized the error of his ways and repealed
    the joke tax. Jokester was declared a hero, and the kingdom lived happily ever after.
  </p>
  <p class="mt-6 leading-7">
    The moral of the story is: never underestimate the power of a good laugh and always be careful
    of bad ideas.
  </p>
</div>
```

## h1

```svelte run
<h1 class="text-center text-4xl font-bold tracking-tight text-balance">
  Taxing Laughter: The Joke Tax Chronicles
</h1>
```

## h2

```svelte run
<h2 class="border-b pb-2 text-3xl font-bold tracking-tight">The People of the Kingdom</h2>
```

## h3

```svelte run
<h3 class="text-2xl font-bold tracking-tight">The Joke Tax</h3>
```

## h4

```svelte run
<h4 class="text-xl font-bold tracking-tight">People stopped telling jokes</h4>
```

## p

```svelte run
<p class="leading-7">
  The king, seeing how much happier his subjects were, realized the error of his ways and repealed
  the joke tax.
</p>
```

## blockquote

```svelte run
<blockquote class="rounded-lg border bg-secondary px-5 py-4 text-secondary-foreground">
  "After all," he said, "everyone enjoys a good joke, so it's only fair that they should pay for the
  privilege."
</blockquote>
```

## table

```svelte run
<div class="w-full overflow-x-auto rounded-lg border bg-card">
  <table class="w-full text-left">
    <thead class="border-b bg-primary text-primary-foreground">
      <tr>
        <th class="px-4 py-2 font-bold">King's Treasury</th>
        <th class="px-4 py-2 font-bold">People's happiness</th>
      </tr>
    </thead>
    <tbody class="divide-y">
      <tr>
        <td class="px-4 py-2">Empty</td>
        <td class="px-4 py-2">Overflowing</td>
      </tr>
      <tr>
        <td class="px-4 py-2">Modest</td>
        <td class="px-4 py-2">Satisfied</td>
      </tr>
      <tr>
        <td class="px-4 py-2">Full</td>
        <td class="px-4 py-2">Ecstatic</td>
      </tr>
    </tbody>
  </table>
</div>
```

## list

```svelte run
<ul class="ml-6 list-[square] space-y-2">
  <li>1st level of puns: 5 gold coins</li>
  <li>2nd level of jokes: 10 gold coins</li>
  <li>3rd level of one-liners: 20 gold coins</li>
</ul>
```

## Inline code

```svelte run
<code class="rounded-sm border bg-card px-1 py-0.5 font-mono text-sm">@lucide/svelte</code>
```

## Lead

```svelte run
<p class="text-xl text-muted-foreground">
  A modal dialog that interrupts the user with important content and expects a response.
</p>
```

## Large

```svelte run
<div class="text-lg font-bold">Are you absolutely sure?</div>
```

## Small

```svelte run
<small class="text-sm leading-none">Email address</small>
```

## Muted

```svelte run
<p class="text-sm text-muted-foreground">Enter your email address.</p>
```
