---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q207"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-ch3sup"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q207.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 196 / book p. 182)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-18, find vector and parametric equations for the line or plane in question.

18. The plane in $\mathbb{R}^3$ with equation $2x - 6y + 3z = 5$.

## Hint

Find one point satisfying the equation and two independent vectors orthogonal to the normal $(2, -6, 3)$.

## Solution

A point on the plane is $(1, 0, 1)$ since $2 + 0 + 3 = 5$. Two independent directions orthogonal to $(2, -6, 3)$ are $(3, 1, 0)$ and $(0, 1, 2)$.

Vector equation: $(x, y, z) = (1, 0, 1) + t_1(3, 1, 0) + t_2(0, 1, 2)$.

Parametric equations: $x = 1 + 3t_1$, $y = t_1 + t_2$, $z = 1 + 2t_2$.
