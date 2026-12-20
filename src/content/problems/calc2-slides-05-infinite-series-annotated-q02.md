---
id: "calc2-slides-05-infinite-series-annotated-q02"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Infinite Series (Annotated)"
paper_slug: "calc2-slides-05-infinite-series-annotated"
question_number: 2
question_label: "Example 2 (Section 9.1)"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-infinite-series-annotated-q02.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/05-Infinite Series - Annotated.pdf (p. 7)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Find

$$\lim_{n\to\infty} \frac{3n^2}{7n^2+1}.$$

## Hint

Divide numerator and denominator by the highest power of $n$ in the denominator.

## Solution

Divide numerator and denominator by $n^2$:

$$\frac{3n^2}{7n^2+1} = \frac{3}{7 + \frac{1}{n^2}}.$$

As $n\to\infty$ we have $\frac{1}{n^2}\to 0$, so by the limit laws

$$\lim_{n\to\infty} \frac{3n^2}{7n^2+1} = \frac{3}{7+0} = \boxed{\frac{3}{7}}.$$