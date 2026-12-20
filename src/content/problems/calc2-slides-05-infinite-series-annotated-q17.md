---
id: "calc2-slides-05-infinite-series-annotated-q17"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Infinite Series (Annotated)"
paper_slug: "calc2-slides-05-infinite-series-annotated"
question_number: 17
question_label: "Example 6 (Section 9.5)"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/05-Infinite Series - Annotated.pdf (p. 43)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Show that

$$\sum_{n=1}^\infty (-1)^{n+1}\frac{1}{\sqrt{n}}$$

is conditionally convergent.

## Hint

Show convergence with the Alternating Series Test, and show that the series of absolute values diverges by the $p$-Series Test with $p = \frac{1}{2}$.

## Solution

Let $u_n = (-1)^{n+1}\frac{1}{\sqrt{n}}$ and $a_n = \frac{1}{\sqrt{n}}$. Then $a_n > 0$, the terms decrease since $a_{n+1} = \frac{1}{\sqrt{n+1}} < \frac{1}{\sqrt{n}} = a_n$, and $a_n \to 0$. By the Alternating Series Test, $\sum u_n$ converges.

The series of absolute values behaves differently:

$$\sum_{n=1}^\infty |u_n| = \sum_{n=1}^\infty \frac{1}{\sqrt{n}} = \sum_{n=1}^\infty \frac{1}{n^{1/2}},$$

which is a $p$-series with $p = \frac{1}{2} \le 1$, so it diverges.

A series is conditionally convergent when it converges but its series of absolute values diverges. Both conditions are satisfied here.