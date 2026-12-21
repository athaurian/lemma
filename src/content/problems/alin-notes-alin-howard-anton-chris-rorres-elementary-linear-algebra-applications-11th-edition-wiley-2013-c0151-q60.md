---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q60"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es32"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q60.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 168 / book p. 154)"
rubric_files: []
references: []
has_diagram: false
---

## Problem

26. If $\lVert\mathbf{v}\rVert = 2$ and $\lVert\mathbf{w}\rVert = 3$, what are the largest and smallest values possible for $\lVert\mathbf{v} - \mathbf{w}\rVert$? Give a geometric explanation of your results.

## Hint

Use the triangle inequality on $\mathbf{v} = (\mathbf{v} - \mathbf{w}) + \mathbf{w}$.

## Solution

By the triangle inequality, $\lVert\mathbf{v}\rVert = \lVert(\mathbf{v} - \mathbf{w}) + \mathbf{w}\rVert \le \lVert\mathbf{v} - \mathbf{w}\rVert + \lVert\mathbf{w}\rVert$, so $\lVert\mathbf{v} - \mathbf{w}\rVert \ge \lVert\mathbf{v}\rVert - \lVert\mathbf{w}\rVert = 1$. Also $\lVert\mathbf{v} - \mathbf{w}\rVert \le \lVert\mathbf{v}\rVert + \lVert\mathbf{w}\rVert = 5$.

Both bounds occur: $\lVert\mathbf{v} - \mathbf{w}\rVert = 5$ when $\mathbf{w} = -\tfrac{3}{2}\mathbf{v}$ (opposite directions), and $\lVert\mathbf{v} - \mathbf{w}\rVert = 1$ when $\mathbf{w} = \tfrac{3}{2}\mathbf{v}$ (same direction).

Geometrically, $\lVert\mathbf{v} - \mathbf{w}\rVert$ is the distance between the terminal points of $\mathbf{v}$ and $\mathbf{w}$ drawn from a common initial point; the terminal points lie on circles of radii 2 and 3, so the distance ranges between $3 - 2 = 1$ and $3 + 2 = 5$.
