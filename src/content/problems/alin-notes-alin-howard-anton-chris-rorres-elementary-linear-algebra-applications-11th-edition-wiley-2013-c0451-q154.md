---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q154"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex83"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q154.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 485 / book p. 471)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-16, determine whether the transformation is an isomorphism from $M_{22}$ to $\mathbb{R}^4$.

15. $\begin{bmatrix} a & b \\ c & d \end{bmatrix} \to \begin{bmatrix} a \\ a + b \\ a + b + c \\ a + b + c + d \end{bmatrix}$

## Hint

Write the map as a $4 \times 4$ matrix acting on $(a,b,c,d)$ and check its determinant. It is triangular with unit diagonal.

## Solution

In coordinates $(a,b,c,d)$, the map is
$$T(a,b,c,d) = (a,\ a+b,\ a+b+c,\ a+b+c+d),$$
whose matrix is
$$\begin{bmatrix} 1 & 0 & 0 & 0 \\ 1 & 1 & 0 & 0 \\ 1 & 1 & 1 & 0 \\ 1 & 1 & 1 & 1 \end{bmatrix}.$$
This matrix is lower triangular with all diagonal entries equal to $1$, so its determinant is $1 \ne 0$ and it is invertible. Hence $T$ is an isomorphism. Its inverse is
$$(y_1, y_2, y_3, y_4) \mapsto (y_1,\ y_2 - y_1,\ y_3 - y_2,\ y_4 - y_3).$$
