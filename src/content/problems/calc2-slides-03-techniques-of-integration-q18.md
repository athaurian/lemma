---
id: "calc2-slides-03-techniques-of-integration-q18"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 03-Techniques of Integration"
paper_slug: "calc2-slides-03-techniques-of-integration"
question_number: 18
question_label: "Example 5 (Section 7.4)"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-03-techniques-of-integration-q18.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/03-Techniques of Integration.pdf (p. 32)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Find $\int \frac{dx}{\sqrt{9+x^{2}}}$.

## Hint

Use $x=3\tan t$ with $-\frac{\pi}{2}<t<\frac{\pi}{2}$. Then $\sqrt{9+x^{2}}=3\sec t$ and the integral reduces to $\int \sec t\,dt$.

## Solution

Let $x=3\tan t$ with $-\frac{\pi}{2}<t<\frac{\pi}{2}$. Then $dx=3\sec^{2} t\,dt$ and $\sqrt{9+x^{2}}=3\sec t$, so

$$\int \frac{dx}{\sqrt{9+x^{2}}}=\int \frac{3\sec^{2} t}{3\sec t}\,dt=\int \sec t\,dt=\ln|\sec t+\tan t|+C.$$

From $\tan t=\frac{x}{3}$ and the right triangle with legs $x$ and $3$, the hypotenuse is $\sqrt{9+x^{2}}$, so $\sec t=\frac{\sqrt{9+x^{2}}}{3}$. Therefore

$$\int \frac{dx}{\sqrt{9+x^{2}}}=\ln\left|\frac{\sqrt{9+x^{2}}+x}{3}\right|+C=\ln|\sqrt{9+x^{2}}+x|-\ln 3+C=\ln|\sqrt{9+x^{2}}+x|+K.$$