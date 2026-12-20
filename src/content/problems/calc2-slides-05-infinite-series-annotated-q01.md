---
id: "calc2-slides-05-infinite-series-annotated-q01"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Infinite Series (Annotated)"
paper_slug: "calc2-slides-05-infinite-series-annotated"
question_number: 1
question_label: "Example 1 (Section 9.1)"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/05-Infinite Series - Annotated.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Show that if $p$ is a positive integer, then

$$\lim_{n\to\infty} \frac{1}{n^p} = 0.$$

## Hint

For a given $\varepsilon > 0$, pick an integer $N$ with $1/N^p < \varepsilon$ and compare $1/n^p$ with $1/N^p$ for $n \ge N$.

## Solution

Let $\varepsilon > 0$. Choose a positive integer $N$ such that

$$N > \sqrt[p]{\frac{1}{\varepsilon}},$$

which is possible because the right side is a fixed real number. Then $N^p > 1/\varepsilon$, that is, $1/N^p < \varepsilon$. For every $n \ge N$,

$$\left| \frac{1}{n^p} - 0 \right| = \frac{1}{n^p} \le \frac{1}{N^p} < \varepsilon.$$

This is exactly the definition of $\lim_{n\to\infty} \frac{1}{n^p} = 0$.