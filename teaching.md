---
layout: page
title: "teaching"
permalink: /teaching/
description: "Teaching tools by Cris Souza for Management Information Systems courses at The University of Alabama: a grade simulator and a live review game."
---

<p class="teaching__intro">{{ site.data.teaching.intro }}</p>

<ul class="teaching__tools">
  {%- for tool in site.data.teaching.tools %}
  <li>
    <a href="{% if tool.url contains '://' %}{{ tool.url }}{% else %}{{ tool.url | relative_url }}{% endif %}">{{ tool.label }}</a>
    <p>{{ tool.note }}</p>
  </li>
  {%- endfor %}
</ul>
