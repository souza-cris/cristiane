---
layout: page
title: "games"
permalink: /games/
description: "Family games by Cris Souza, starting with Zig Trivia: a picture and voice trivia game for young children, hosted by Ziggy the cat."
---

<p class="teaching__intro">{{ site.data.games.intro }}</p>

<ul class="teaching__tools">
  {%- for game in site.data.games.games %}
  <li>
    <a href="{{ game.url | relative_url }}">{{ game.label }}</a>
    <p>{{ game.note }}</p>
  </li>
  {%- endfor %}
</ul>
