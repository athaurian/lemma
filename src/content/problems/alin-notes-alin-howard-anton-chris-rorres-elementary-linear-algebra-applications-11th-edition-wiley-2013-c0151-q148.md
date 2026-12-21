---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q148"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es35"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q148.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 193 / book p. 179)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-4, let $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ be the vectors in Exercises 1-2. Use Lagrange's identity to rewrite the expression using only dot products and scalar multiplications, and then confirm your result by evaluating both sides of the identity.

3. $\lVert\mathbf{u}\times\mathbf{w}\rVert^2$

## Hint

Lagrange's identity: $\lVert\mathbf{u}\times\mathbf{v}\rVert^2 = \lVert\mathbf{u}\rVert^2\lVert\mathbf{v}\rVert^2 - (\mathbf{u}\cdot\mathbf{v})^2$.

## Solution

Lagrange's identity gives

$$\lVert\mathbf{u}\times\mathbf{w}\rVert^2 = \lVert\mathbf{u}\rVert^2\lVert\mathbf{w}\rVert^2 - (\mathbf{u}\cdot\mathbf{w})^2.$$

Here $\lVert\mathbf{u}\rVert^2 = 14$, $\lVert\mathbf{w}\rVert^2 = 89$, and $\mathbf{u}\cdot\mathbf{w} = 6 + 12 - 7 = 11$, so the value is $14\cdot89 - 121 = 1246 - 121 = 1125$.

Check: $\mathbf{u}\times\mathbf{w} = (20, -23, 14)$ and $20^2 + 23^2 + 14^2 = 400 + 529 + 196 = 1125$.
