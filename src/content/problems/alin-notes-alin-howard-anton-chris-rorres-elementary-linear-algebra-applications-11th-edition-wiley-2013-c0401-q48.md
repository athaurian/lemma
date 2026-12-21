---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q48"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-supp6"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 414 / book p. 400)"
rubric_files: []
has_diagram: false
---

## Problem

12. Let $\mathbf{u}$ and $\mathbf{v}$ be vectors in an inner product space.
(a) Prove that $\|\mathbf{u}\| = \|\mathbf{v}\|$ if and only if $\mathbf{u}+\mathbf{v}$ and $\mathbf{u}-\mathbf{v}$ are orthogonal.
(b) Give a geometric interpretation of this result in $R^2$ with the Euclidean inner product.

## Hint

Expand $\langle \mathbf{u}+\mathbf{v}, \mathbf{u}-\mathbf{v}\rangle$.

## Solution

(a) $$\langle \mathbf{u}+\mathbf{v}, \mathbf{u}-\mathbf{v}\rangle = \|\mathbf{u}\|^2 - \|\mathbf{v}\|^2.$$
Thus $\mathbf{u}+\mathbf{v}$ and $\mathbf{u}-\mathbf{v}$ are orthogonal exactly when $\|\mathbf{u}\|^2 = \|\mathbf{v}\|^2$, that is, when $\|\mathbf{u}\| = \|\mathbf{v}\|$.

(b) In $R^2$, $\mathbf{u}$ and $\mathbf{v}$ are adjacent sides of a parallelogram, and $\mathbf{u}+\mathbf{v}$, $\mathbf{u}-\mathbf{v}$ are its diagonals. The result says the diagonals are perpendicular exactly when the adjacent sides have equal length, that is, exactly when the parallelogram is a rhombus.
