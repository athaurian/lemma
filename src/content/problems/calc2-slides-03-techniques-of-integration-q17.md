---
id: "calc2-slides-03-techniques-of-integration-q17"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 03-Techniques of Integration"
paper_slug: "calc2-slides-03-techniques-of-integration"
question_number: 17
question_label: "Example 4 (Section 7.4)"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-03-techniques-of-integration-q17.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/03-Techniques of Integration.pdf (pp. 30-31)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
  - "The example spans two slides: page 30 carries the substitution and page 31 converts back to x."
---

## Problem

Find $\int \sqrt{a^{2}-x^{2}}\,dx$.

## Hint

Use the trigonometric substitution $x=a\sin t$ with $-\frac{\pi}{2}\le t\le \frac{\pi}{2}$, which makes $\sqrt{a^{2}-x^{2}}=a\cos t$.

## Solution

Let $x=a\sin t$ with $-\frac{\pi}{2}\le t\le \frac{\pi}{2}$. Then $dx=a\cos t\,dt$ and $\sqrt{a^{2}-x^{2}}=a\cos t$, since $\cos t\ge 0$ on this interval. Therefore

$$\int \sqrt{a^{2}-x^{2}}\,dx=\int a\cos t\cdot a\cos t\,dt=a^{2}\int \cos^{2} t\,dt=\frac{a^{2}}{2}\int (1+\cos 2t)\,dt.$$

Integrating,

$$\frac{a^{2}}{2}\left(t+\frac{1}{2}\sin 2t\right)+C=\frac{a^{2}}{2}(t+\sin t\cos t)+C.$$

From $x=a\sin t$ we get $t=\sin^{-1}\left(\frac{x}{a}\right)$, $\sin t=\frac{x}{a}$, and $\cos t=\sqrt{1-\frac{x^{2}}{a^{2}}}=\frac{1}{a}\sqrt{a^{2}-x^{2}}$. Hence

$$\int \sqrt{a^{2}-x^{2}}\,dx=\frac{a^{2}}{2}\sin^{-1}\left(\frac{x}{a}\right)+\frac{x}{2}\sqrt{a^{2}-x^{2}}+C.$$