---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q151"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es35"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q151.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 193 / book p. 179)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-6, let $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ be the vectors in Exercises 1-2. Compute the vector triple product directly, and check your result by using parts (d) and (e) of Theorem 3.5.1.

6. $(\mathbf{u}\times\mathbf{v})\times\mathbf{w}$

## Hint

Compute $\mathbf{u}\times\mathbf{v}$ first; for the check use $(\mathbf{u}\times\mathbf{v})\times\mathbf{w} = (\mathbf{u}\cdot\mathbf{w})\mathbf{v} - (\mathbf{v}\cdot\mathbf{w})\mathbf{u}$.

## Solution

Directly: $\mathbf{u}\times\mathbf{v} = (-4, 9, 6)$, so

$$(\mathbf{u}\times\mathbf{v})\times\mathbf{w} = (9\cdot7 - 6\cdot6,\ 6\cdot2 - (-4)\cdot7,\ (-4)\cdot6 - 9\cdot2) = (27, 40, -42).$$

By Theorem 3.5.1(e): $(\mathbf{u}\cdot\mathbf{w})\mathbf{v} - (\mathbf{v}\cdot\mathbf{w})\mathbf{u} = 11(0, 2, -3) - (-9)(3, 2, -1) = (0, 22, -33) + (27, 18, -9) = (27, 40, -42)$.
