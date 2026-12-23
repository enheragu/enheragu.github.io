---
title: Academic Work
description: Academic background of Enrique Heredia Aguado, including teaching and PhD, Master's, and Bachelor's studies in robotics, computer vision, and AI.
layout: default
permalink: /academic/
custom_css:
- /css/timeline.css
custom_js:
- /js/repo-cards.js
---

<section class="page-section">
    <div class="page-header">
        <div class="page-brand-muted">{{ site.title }}</div>
        <h1>Academic Work</h1>
        <span class="page-subtitle">Teaching · PhD · Master's · Bachelor's</span>
        {% include page_nav.html %}
    </div>
    {% comment %} The timeline (css/timeline.css): a branch with its box for each entry of _data/academic.yml. {% endcomment %}
    <div class="timeline" style="--branch: var(--pal-blue)">
        <p class="timeline-title">Academic Journey</p>
    {% for item in site.data.academic.items %}
        <div class="timeline-branch" style="--branch: var(--pal-{{ item.color }})">
            <h2 class="timeline-tag"><span>{{ item.branch }}</span></h2>
            <div id="{{ item.id }}" class="timeline-entry">
                <h3 class="timeline-title">{% include entry_label.html item=item %}</h3>
                <div class="timeline-box">
                {% include_relative {{ site.data.academic.content_path }}/{{ item.id | downcase | replace: '-', '_' }}.html %}
                </div>
            </div>
        </div>
        <p class="timeline-point">merge {{ item.branch }}</p>
    {% endfor %}
    </div>
</section>
