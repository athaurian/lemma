---
id: "calc2-slides-03-techniques-of-integration-q19"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 03-Techniques of Integration"
paper_slug: "calc2-slides-03-techniques-of-integration"
question_number: 19
question_label: "Example 6 (Section 7.4)"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-03-techniques-of-integration-q19.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/03-Techniques of Integration.pdf (p. 33)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Calculate $\int_{2}^{4} \frac{\sqrt{x^{2}-4}}{x}\,dx$.

## Hint

Use $x=2\sec t$ with $0\le t<\frac{\pi}{2}$. The restriction makes $\tan t\ge 0$, which removes the absolute value from $\sqrt{x^{2}-4}=2|\tan t|$.

## Solution

Let $x=2\sec t$ with $0\le t<\frac{\pi}{2}$, which is acceptable because $2\le x\le 4$ keeps $t$ in this interval. Then $dx=2\sec t\tan t\,dt$ and

$$\sqrt{x^{2}-4}=\sqrt{4\sec^{2} t-4}=\sqrt{4\tan^{2} t}=2|\tan t|=2\tan t.$$

The limits change from $x=2$ to $t=0$ and from $x=4$ to $\sec t=2$, that is $t=\frac{\pi}{3}$. Hence

$$\int_{2}^{4}\frac{\sqrt{x^{2}-4}}{x}\,dx=\int_{0}^{\pi/3}\frac{2\tan t}{2\sec t}2\sec t\tan t\,dt=2\int_{0}^{\pi/3}\tan^{2} t\,dt=2\int_{0}^{\pi/3}(\sec^{2} t-1)\,dt.$$

Therefore

$$2\left[\tan t-t\right]_{0}^{\pi/3}=2\sqrt{3}-\frac{2\pi}{3}\approx 1.37.$$