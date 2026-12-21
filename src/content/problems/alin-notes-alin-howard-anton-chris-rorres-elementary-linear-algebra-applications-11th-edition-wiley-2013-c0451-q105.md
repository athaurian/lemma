---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q105"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex82"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q105.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 478 / book p. 464)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-4, determine whether multiplication by $A$ is one-to-one by computing the nullity of $A$ and then applying Theorem 8.2.1.

(a) $A = \begin{bmatrix} 1 & 2 \\ 2 & 7 \\ 3 & 9 \end{bmatrix}$

(b) $A = \begin{bmatrix} 1 & -3 & 6 & 1 \\ 0 & 1 & 2 & 4 \\ 0 & 0 & 0 & 1 \end{bmatrix}$

## Hint

Find the rank by row reduction, then use $\operatorname{nullity}(A) = n - \operatorname{rank}(A)$ for an $n$-column matrix. Multiplication by $A$ is one-to-one exactly when the nullity is zero.

## Solution

(a) The two columns are not scalar multiples of each other, so $\operatorname{rank}(A) = 2$. With $n = 2$ columns, $\operatorname{nullity}(A) = 2 - 2 = 0$. The nullity is zero, so multiplication by $A$ is one-to-one.

(b) The matrix is already in row echelon form with three nonzero rows, so $\operatorname{rank}(A) = 3$. With $n = 4$ columns, $\operatorname{nullity}(A) = 4 - 3 = 1$. The nullity is nonzero, so multiplication by $A$ is not one-to-one.
