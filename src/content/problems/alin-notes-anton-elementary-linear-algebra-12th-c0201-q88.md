---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q88"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch3sup"
question_number: 88
question_label: "9"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 214)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 581, Answers to Exercises)"
has_diagram: false
---

## Problem

Using the points in Exercise 7, find the cosine of the angle between the vectors $\overrightarrow{PQ}$ and $\overrightarrow{PR}$.

## Hint

Use $\cos\theta = \frac{\overrightarrow{PQ} \cdot \overrightarrow{PR}}{\|\overrightarrow{PQ}\|\,\|\overrightarrow{PR}\|}$.

## Solution

With $P(3, -1, 4)$, $Q(6, 0, 2)$, $R(5, 1, 1)$: $\overrightarrow{PQ} = (3, 1, -2)$ and $\overrightarrow{PR} = (2, 2, -3)$. Then
$$\overrightarrow{PQ} \cdot \overrightarrow{PR} = 6 + 2 + 6 = 14, \quad \|\overrightarrow{PQ}\| = \sqrt{14}, \quad \|\overrightarrow{PR}\| = \sqrt{17},$$
so
$$\cos\theta = \frac{14}{\sqrt{14}\sqrt{17}} = \sqrt{\frac{14}{17}}.$$

## Rubric Notes

Official answer (Answers to Exercises, p. A23): $\sqrt{14/17}$ (printed with a radical over the fraction; the plain text extraction drops the radical sign)
