---
id: "calc2-slides-05-infinite-series-annotated-q04"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Infinite Series (Annotated)"
paper_slug: "calc2-slides-05-infinite-series-annotated"
question_number: 4
question_label: "Example 5 (Section 9.1)"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/05-Infinite Series - Annotated.pdf (p. 10)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Show that if $-1 < r < 1$ then

$$\lim_{n\to\infty} r^n = 0.$$

## Hint

Write $1/|r| = 1+p$ with $p>0$ and use the binomial inequality $(1+p)^n \ge 1+np$.

## Solution

If $r = 0$ then $r^n = 0$ for all $n$ and the claim is clear. Assume $0 < |r| < 1$ and write

$$\frac{1}{|r|} = 1+p, \qquad p = \frac{1}{|r|}-1 > 0.$$

By the binomial theorem,

$$(1+p)^n = 1 + np + \binom{n}{2}p^2 + \cdots + p^n \ge 1+np.$$

Therefore

$$|r|^n = \frac{1}{(1+p)^n} \le \frac{1}{1+np} \le \frac{1}{np}.$$

Since $\frac{1}{np}\to 0$, the Squeeze Theorem gives $|r|^n \to 0$, so $r^n \to 0$.