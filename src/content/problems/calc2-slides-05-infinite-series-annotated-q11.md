---
id: "calc2-slides-05-infinite-series-annotated-q11"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Infinite Series (Annotated)"
paper_slug: "calc2-slides-05-infinite-series-annotated"
question_number: 11
question_label: "Example 3 (Section 9.4)"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/05-Infinite Series - Annotated.pdf (p. 32)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Determine the convergence or divergence of each series.

(a) $\displaystyle\sum_{n=1}^\infty \frac{3n-2}{n^3-2n^2+11}$

(b) $\displaystyle\sum_{n=1}^\infty \frac{1}{\sqrt{n^2+19n}}$

## Hint

Use the Limit Comparison Test, comparing each series with the dominant power of $n$ in its term: $\frac{3}{n^2}$ for (a) and $\frac{1}{n}$ for (b).

## Solution

(a) Take $b_n = \frac{1}{n^2}$. Then

$$\lim_{n\to\infty} \frac{a_n}{b_n} = \lim_{n\to\infty} \frac{n^2(3n-2)}{n^3-2n^2+11} = \lim_{n\to\infty} \frac{3n^3-2n^2}{n^3-2n^2+11} = 3.$$

The limit is positive and finite, and $\sum \frac{1}{n^2}$ converges ($p$-series with $p = 2 > 1$), so $\sum \frac{3n-2}{n^3-2n^2+11}$ converges.

(b) Take $b_n = \frac{1}{n}$. Then

$$\lim_{n\to\infty} \frac{a_n}{b_n} = \lim_{n\to\infty} \frac{n}{\sqrt{n^2+19n}} = \lim_{n\to\infty} \frac{1}{\sqrt{1+\frac{19}{n}}} = 1.$$

The limit is positive and finite, and $\sum \frac{1}{n}$ diverges, so $\sum \frac{1}{\sqrt{n^2+19n}}$ diverges.