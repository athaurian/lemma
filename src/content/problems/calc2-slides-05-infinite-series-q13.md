---
id: "calc2-slides-05-infinite-series-q13"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Infinite Series"
paper_slug: "calc2-slides-05-infinite-series"
question_number: 13
question_label: "Example 5 (Section 9.4)"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-infinite-series-q13.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/3. Barisan & Deret Tak Hingga/05-Infinite Series.pdf (p. 35)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Test for convergence or divergence:

$$\sum_{n=1}^\infty \frac{2^n}{n!}$$

## Hint

The term contains $n!$ and $r^n$, so apply the Ratio Test.

## Solution

Let $a_n = \frac{2^n}{n!}$. Then

$$\frac{a_{n+1}}{a_n} = \frac{2^{n+1}}{(n+1)!}\cdot\frac{n!}{2^n} = \frac{2}{n+1}.$$

Hence

$$\rho = \lim_{n\to\infty} \frac{a_{n+1}}{a_n} = \lim_{n\to\infty} \frac{2}{n+1} = 0 < 1,$$

so the series converges by the Ratio Test. In fact $\sum_{n=1}^\infty \frac{2^n}{n!} = e^2 - 1$.
