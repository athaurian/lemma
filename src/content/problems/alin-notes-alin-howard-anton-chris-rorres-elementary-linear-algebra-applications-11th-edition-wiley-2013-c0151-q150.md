---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q150"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es35"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q150.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 193 / book p. 179)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-6, let $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ be the vectors in Exercises 1-2. Compute the vector triple product directly, and check your result by using parts (d) and (e) of Theorem 3.5.1.

5. $\mathbf{u}\times(\mathbf{v}\times\mathbf{w})$

## Hint

Compute $\mathbf{v}\times\mathbf{w}$ first, then cross with $\mathbf{u}$; for the check use $\mathbf{u}\times(\mathbf{v}\times\mathbf{w}) = (\mathbf{u}\cdot\mathbf{w})\mathbf{v} - (\mathbf{u}\cdot\mathbf{v})\mathbf{w}$.

## Solution

Directly: $\mathbf{v}\times\mathbf{w} = (32, -6, -4)$, so

$$\mathbf{u}\times(\mathbf{v}\times\mathbf{w}) = (2(-4) - (-1)(-6),\ (-1)(32) - 3(-4),\ 3(-6) - 2(32)) = (-14, -20, -82).$$

By Theorem 3.5.1(d): $(\mathbf{u}\cdot\mathbf{w})\mathbf{v} - (\mathbf{u}\cdot\mathbf{v})\mathbf{w} = 11(0, 2, -3) - 7(2, 6, 7) = (0, 22, -33) - (14, 42, 49) = (-14, -20, -82)$.
