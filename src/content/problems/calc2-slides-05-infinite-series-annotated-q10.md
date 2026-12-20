---
id: "calc2-slides-05-infinite-series-annotated-q10"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Infinite Series (Annotated)"
paper_slug: "calc2-slides-05-infinite-series-annotated"
question_number: 10
question_label: "Example 1 (Section 9.4)"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/05-Infinite Series - Annotated.pdf (p. 30)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Does

$$\sum_{n=1}^\infty \frac{n}{5n^2-4}$$

converge or diverge?

## Hint

Drop the $-4$ in the denominator so every term is at least $\frac{1}{5n}$, then compare with the harmonic series.

## Solution

For $n \ge 1$ we have $5n^2 - 4 \le 5n^2$, so

$$\frac{n}{5n^2-4} \ge \frac{n}{5n^2} = \frac{1}{5n}.$$

The series $\sum_{n=1}^\infty \frac{1}{5n} = \frac{1}{5}\sum_{n=1}^\infty \frac{1}{n}$ diverges because the harmonic series diverges. By the Ordinary Comparison Test, the given series diverges.