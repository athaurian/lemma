---
id: "calc2-slides-05-infinite-series-q12"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Infinite Series"
paper_slug: "calc2-slides-05-infinite-series"
question_number: 12
question_label: "Example 4 (Section 9.4)"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/3. Barisan & Deret Tak Hingga/05-Infinite Series.pdf (p. 33)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Does

$$\sum_{n=1}^\infty \frac{\ln n}{n^2}$$

converge or diverge?

## Hint

Compare with $\frac{1}{n^{3/2}}$, a $p$-series that converges, and evaluate $\lim_{n\to\infty} \frac{\ln n}{\sqrt{n}}$ with l'Hôpital's Rule.

## Solution

Take $b_n = \frac{1}{n^{3/2}}$. Then

$$\frac{a_n}{b_n} = \frac{\ln n}{n^2}\cdot n^{3/2} = \frac{\ln n}{\sqrt{n}}.$$

By l'Hôpital's Rule,

$$\lim_{x\to\infty} \frac{\ln x}{\sqrt{x}} = \lim_{x\to\infty} \frac{1/x}{\frac{1}{2\sqrt{x}}} = \lim_{x\to\infty} \frac{2}{\sqrt{x}} = 0.$$

Since $\sum \frac{1}{n^{3/2}}$ converges ($p = \frac{3}{2} > 1$) and the limit is $0$, the Limit Comparison Test gives that $\sum \frac{\ln n}{n^2}$ converges.

Comparing instead with $\frac{1}{n^2}$ fails because the ratio limit is $\infty$, and comparing with $\frac{1}{n}$ fails because the ratio limit is $0$ while $\sum \frac{1}{n}$ diverges. The choice $\frac{1}{n^{3/2}}$ lies between them.
