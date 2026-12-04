{% if site.userscripts.size > 0 %}
JS
====

{% for script in site.userscripts %}
 * [{{ script.name }} `{{ script.version }}`]({{ script.file.path | relative_url }})

   {% if script.description %}{{ script.description }}{% endif %}
{% endfor %}
{% endif %}

{% if site.userscripts.size > 0 and site.userstyles.size > 0 %}
<br />
<hr />
<br />
{% endif %}

{% if site.userstyles.size > 0 %}
CSS
=====

{% for style in site.userstyles %}
 * [{{ style.name }} `{{ style.version }}`]({{ style.file.path | relative_url }})

   {% if script.description %}{{ script.description }}{% endif %}
{% endfor %}

{% endif %}
