---
title: Research Projects
description: Research projects by Enrique Heredia Aguado in robotics, computer vision, and AI, including funded collaborations and applied research work.
layout: default
permalink: /projects/
custom_css:
- /css/timeline.css
custom_js:
- /js/repo-cards.js
---

<section class="page-section">
    <div class="page-header">
        <div class="page-brand-muted">{{ site.title }}</div>
        <h1>Research Projects</h1>
        <span class="page-subtitle">Projects I have been involved in during my career</span>
        {% include page_nav.html %}
    </div>
    {% comment %}
      The timeline (css/timeline.css): a branch for each group of _data/projects.yml, with a box for each of its projects
      (all but those with `panel: false` or `cv: false`).
    {% endcomment %}
    <div class="timeline" style="--branch: var(--pal-red)">
        <p class="timeline-title">Research Projects</p>
    {% for group in site.data.projects.groups %}
        <div class="timeline-branch" style="--branch: var(--pal-{{ group.color }})">
            <h2 class="timeline-tag"><span>{{ group.name }}</span></h2>
            {% for item in site.data.projects.items %}{% if item.group != group.id or item.panel == false or item.cv == false %}{% continue %}{% endif %}
            <div id="{{ item.id }}" class="timeline-entry">
                <h3 class="timeline-title">{% include entry_label.html item=item %}</h3>
                <div class="timeline-box">
                {% include_relative {{ site.data.projects.content_path }}/{{ item.id | downcase | replace: '-', '_' }}.html %}
                </div>
            </div>
            {% endfor %}
        </div>
        <p class="timeline-point">merge {{ group.id }}</p>
    {% endfor %}
    </div>
</section>
