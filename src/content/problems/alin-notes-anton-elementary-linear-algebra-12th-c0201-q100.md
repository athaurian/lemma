---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q100"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch3sup"
question_number: 100
question_label: "21"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 215)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 581, Answers to Exercises)"
has_diagram: false
---

## Problem

Find a point-normal equation for the plane that passes through the points $P(9, 0, 4)$, $Q(-1, 4, 3)$, and $R(0, 6, -2)$.

## Hint

Use $\mathbf{n} = \overrightarrow{PQ} \times \overrightarrow{PR}$ and the point $P$.

## Solution

$\overrightarrow{PQ} = (-10, 4, -1)$ and $\overrightarrow{PR} = (-9, 6, -6)$, so
$$\mathbf{n} = (-10, 4, -1) \times (-9, 6, -6) = (4(-6) - (-1)6,\ (-1)(-9) - (-10)(-6),\ (-10)6 - 4(-9)) = (-18, -51, -24).$$
Hence
$$-18(x - 9) - 51y - 24(z - 4) = 0.$$

## Rubric Notes

Official answer (Answers to Exercises, p. A23): $-18(x - 9) - 51y - 24(z - 4) = 0$
