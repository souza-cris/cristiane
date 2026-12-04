---
layout: page
title: "publications"
permalink: /publications/
description: "Publications by Cris Souza on human-AI collaboration, the human side of information security, and how people adopt technology, each with a short summary."
---

{% include study-callout.html variant="full" %}

{%- comment -%}
  Newest first. Each title opens the publication's own page (spec 013), which
  links on to the paper itself.
{%- endcomment -%}
{% assign pubs = site.publications | sort: "year" | reverse %}
<section class="research-section">
  {% for pub in pubs %}
  <div class="publication">
    <p class="publication__title"><a href="{{ pub.url | relative_url }}">{{ pub.title }}</a></p>
    <p class="publication__authors">{{ pub.authors }}</p>
    {% if pub.venue != "" %}<p class="publication__venue">{{ pub.venue }}</p>{% endif %}
    {% if pub.summary and pub.summary != "" %}<p class="publication__summary">{{ pub.summary }}</p>{% endif %}
    {% if pub.tag %}<p class="publication__tag">{{ pub.tag }}</p>{% endif %}
  </div>
  {% endfor %}
</section>
