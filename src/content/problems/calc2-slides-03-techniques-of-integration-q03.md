---
id: "calc2-slides-03-techniques-of-integration-q03"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 03-Techniques of Integration"
paper_slug: "calc2-slides-03-techniques-of-integration"
question_number: 3
question_label: "Example 7 (Section 7.1)"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-03-techniques-of-integration-q03.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/03-Techniques of Integration.pdf (p. 7)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Evaluate $\int_{2}^{5} t\sqrt{t^{2}-4}\,dt$.

## Hint

Substitute $u=t^{2}-4$ and remember to change the limits of integration.

## Solution

Let $u=t^{2}-4$, so $du=2t\,dt$. When $t=2$, $u=0$, and when $t=5$, $u=21$. Thus

$$\int_{2}^{5} t\sqrt{t^{2}-4}\,dt=\frac{1}{2}\int_{0}^{21} u^{1/2}\,du=\frac{1}{2}\cdot\frac{2}{3}\left[u^{3/2}\right]_{0}^{21}=\frac{1}{3}(21)^{3/2}\approx 32.08.$$

Since $21^{3/2}=21\sqrt{21}$, the exact value is $7\sqrt{21}$.