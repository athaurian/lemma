---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q149"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es35"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q149.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 193 / book p. 179)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-4, let $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ be the vectors in Exercises 1-2. Use Lagrange's identity to rewrite the expression using only dot products and scalar multiplications, and then confirm your result by evaluating both sides of the identity.

4. $\lVert\mathbf{v}\times\mathbf{u}\rVert^2$

## Hint

Apply Lagrange's identity to $\mathbf{v}$ and $\mathbf{u}$.

## Solution

$$\lVert\mathbf{v}\times\mathbf{u}\rVert^2 = \lVert\mathbf{v}\rVert^2\lVert\mathbf{u}\rVert^2 - (\mathbf{v}\cdot\mathbf{u})^2.$$

Here $\lVert\mathbf{v}\rVert^2 = 13$, $\lVert\mathbf{u}\rVert^2 = 14$, and $\mathbf{v}\cdot\mathbf{u} = 0 + 4 + 3 = 7$, so the value is $13\cdot14 - 49 = 182 - 49 = 133$.

Check: $\mathbf{v}\times\mathbf{u} = (4, -9, -6)$ and $16 + 81 + 36 = 133$.
