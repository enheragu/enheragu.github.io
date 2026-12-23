---
title: Gallery
description: Photo gallery of Enrique Heredia Aguado with snapshots from robotics field tests, conferences, and laboratory work, and other nice photos I like :).
layout: default
permalink: /gallery/
custom_css:
    - /css/timeline.css
shared_custom_css:
    - gallery-primitives.css
    - lightbox.css
shared_custom_js:
    - lightbox.js
custom_js:
    - /js/gallery.js
---

<section class="page-section">
    <div class="page-header">
        <div class="page-brand-muted">{{ site.title }}</div>
        <h1>Photo Gallery</h1>
        <span class="page-subtitle">A small peek into field tests, conferences & lab life</span>
        {% include page_nav.html %}
    </div>
    {% include wip_banner.html %}
    {% comment %}
      The timeline (css/timeline.css): the groups of _data/galleries.yml, their branches, and a box of photos for each
      campaign. Each photo opens the viewer of the theme (js/gallery.js).
    {% endcomment %}
    {% assign gallery = site.data.galleries %}
    <div class="timeline" style="--branch: var(--pal-gray)">
        <p class="timeline-title">Photo Gallery</p>
    {% for group in gallery.groups %}
        <div class="timeline-branch" style="--branch: var(--pal-{{ group.color }})">
            <h2 class="timeline-tag"><span>{{ group.name }}</span></h2>
        {% assign branches = gallery.branches | where: "group", group.name %}
        {% for branch in branches %}
            <div class="timeline-branch" style="--branch: var(--pal-{{ branch.color }})">
                <h3 class="timeline-tag"><span>{{ branch.name }}</span></h3>
            {% for campaign in branch.campaigns %}
                <div id="{{ campaign.id }}" class="timeline-entry">
                    <h4 class="timeline-title">{% include entry_label.html item=campaign %}</h4>
                    <div class="timeline-box gallery-grid">
                    {% for image in campaign.images %}
                        {% assign text = image.text | strip %}
                        {% capture alt %}{% if text != "" %}{{ text }}{% else %}{{ campaign.name }}, photo {{ forloop.index }}{% endif %}{% endcapture %}
                        <button type="button" class="gallery-item{% if image.layout %} gallery-item--{{ image.layout }}{% endif %}" aria-label="Open photo: {{ alt | escape }}"
                                data-src="{{ gallery.imagefolder }}/{{ image.name }}" data-text="{{ text | escape }}"
                                data-credit="{% include photo_credit.html image=image %}">
                            <img src="{{ gallery.thumbnailfolder }}/{{ image.name }}" alt="{{ alt | escape }}" loading="lazy"{% if image.thumb_position %} style="object-position: {{ image.thumb_position }}"{% endif %}>
                            {% if text != "" %}<span class="gallery-item-overlay"><span>{{ text }}</span></span>{% endif %}
                        </button>
                    {% endfor %}
                    </div>
                </div>
            {% endfor %}
            </div>
            <p class="timeline-point">merge {{ branch.name }}</p>
        {% endfor %}
        </div>
        <p class="timeline-point">merge {{ group.name }}</p>
    {% endfor %}
    </div>
</section>
{% include widgets/widget_lightbox.html overlay_id='gallery-viewer' title='Photo viewer' %}
