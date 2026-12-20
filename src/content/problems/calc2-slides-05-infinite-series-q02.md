---
id: "calc2-slides-05-infinite-series-q02"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Infinite Series"
paper_slug: "calc2-slides-05-infinite-series"
question_number: 2
question_label: "Example 2 (Section 9.1)"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-infinite-series-q02.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/3. Barisan & Deret Tak Hingga/05-Infinite Series.pdf (p. 7)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "The slide's solution opens with the fraction 3n^2/(n^2+1), dropping the factor 7. The statement and the final value 3/7 are correct."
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

$$\lim_{n\to\infty} \frac{3n^2}{7n^2+1} = \frac{3}{7+0} = \frac{3}{7}.$$
