---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q140"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex83"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q140.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 485 / book p. 471)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-8, state whether the transformation is an isomorphism. No proof required.

1. $c_0 + c_1x \to (c_0 - c_1, c_1)$ from $P_1$ to $\mathbb{R}^2$.

## Hint

Both spaces have dimension $2$. A linear map between spaces of equal dimension is an isomorphism exactly when its matrix is invertible.

## Solution

Yes, it is an isomorphism. In the bases $\{1, x\}$ of $P_1$ and the standard basis of $\mathbb{R}^2$, the map has matrix
$$\begin{bmatrix} 1 & -1 \\ 0 & 1 \end{bmatrix},$$
whose determinant is $1 \ne 0$. So the map is linear, one-to-one and onto.

Indeed, it is invertible: given $(y_1, y_2) = (c_0 - c_1, c_1)$, we recover $c_1 = y_2$ and $c_0 = y_1 + y_2$.
