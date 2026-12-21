---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q155"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex83"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q155.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 485 / book p. 471)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-16, determine whether the transformation is an isomorphism from $M_{22}$ to $\mathbb{R}^4$.

16. $\begin{bmatrix} a & b \\ c & d \end{bmatrix} \to \begin{bmatrix} a + b \\ a + b \\ a + b + c \\ a + b + c + d \end{bmatrix}$

## Hint

The first two components of the image are equal, so the map cannot be onto $\mathbb{R}^4$. Alternatively, its matrix has two equal rows.

## Solution

No, it is not an isomorphism. In coordinates,
$$T(a,b,c,d) = (a+b,\ a+b,\ a+b+c,\ a+b+c+d),$$
so the first two components of every image are equal. For example $(0,1,0,0)$ is not in the range. Equivalently, the matrix
$$\begin{bmatrix} 1 & 1 & 0 & 0 \\ 1 & 1 & 0 & 0 \\ 1 & 1 & 1 & 0 \\ 1 & 1 & 1 & 1 \end{bmatrix}$$
has two equal rows and hence determinant $0$.

Its kernel is not trivial either. From $a + b = 0$, $a + b + c = 0$ and $a + b + c + d = 0$ we get $b = -a$, $c = 0$ and $d = 0$, so
$$\ker(T) = \operatorname{span}\left\{\begin{bmatrix} 1 & -1 \\ 0 & 0 \end{bmatrix}\right\}.$$
