---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q205"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-ch3sup"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q205.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 196 / book p. 182)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-18, find vector and parametric equations for the line or plane in question.

16. The plane in $\mathbb{R}^3$ that contains the point $P(-2, 1, 0)$ and is parallel to the plane $8x - 6y - z = 4$.

## Hint

Parallel planes have parallel normals; find two independent directions orthogonal to $(8, -6, -1)$.

## Solution

The normal is $\mathbf{n} = (8, -6, -1)$. Two independent vectors orthogonal to it are $(3, 4, 0)$ and $(1, 0, 8)$.

Vector equation: $(x, y, z) = (-2, 1, 0) + t_1(3, 4, 0) + t_2(1, 0, 8)$.

Parametric equations: $x = -2 + 3t_1 + t_2$, $y = 1 + 4t_1$, $z = 8t_2$.

Equivalently the plane is $8(x + 2) - 6(y - 1) - z = 0$.
