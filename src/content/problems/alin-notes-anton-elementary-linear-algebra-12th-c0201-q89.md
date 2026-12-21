---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q89"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch3sup"
question_number: 89
question_label: "10"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0201-q89.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 214)"
rubric_files: []
has_diagram: false
---

## Problem

Using the points in Exercise 8, find the cosine of the angle between the vectors $\overrightarrow{PQ}$ and $\overrightarrow{PR}$.

## Hint

Use $\cos\theta = \frac{\overrightarrow{PQ} \cdot \overrightarrow{PR}}{\|\overrightarrow{PQ}\|\,\|\overrightarrow{PR}\|}$.

## Solution

With $P(-3, 1, 0, 6)$, $Q(0, 5, 1, -2)$, $R(-4, 1, 4, 0)$: $\overrightarrow{PQ} = (3, 4, 1, -8)$ and $\overrightarrow{PR} = (-1, 0, 4, -6)$. Then
$$\overrightarrow{PQ} \cdot \overrightarrow{PR} = -3 + 0 + 4 + 48 = 49, \quad \|\overrightarrow{PQ}\| = \sqrt{90}, \quad \|\overrightarrow{PR}\| = \sqrt{53},$$
so
$$\cos\theta = \frac{49}{\sqrt{90}\sqrt{53}} = \frac{49}{3\sqrt{530}} = \frac{49\sqrt{530}}{1590}.$$
