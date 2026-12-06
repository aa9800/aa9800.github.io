---
layout: page
title: projects
permalink: /projects/
description: Selected projects.
nav: true
nav_order: 2
horizontal: false
---

<!-- pages/projects.md -->
<div class="projects">
{% assign sorted_projects = site.projects | sort: "importance" %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
</div>

{% comment %}
TripFlow stub (repo is private for now; do not link it). To enable, add _projects/5_tripflow.md:
  layout: page, title: TripFlow, description: TODO(tripflow-description), importance: 5, category: work
{% endcomment %}
