---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q152"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex73"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q152.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 442 / book p. 428)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 27-28, use Theorem 7.3.4 to classify the matrix as positive definite, negative definite, or indefinite.

27. (a) $A = \begin{bmatrix} 3 & 1 & 2 \\ 1 & -1 & 3 \\ 2 & 3 & 2 \end{bmatrix}$
(b) $A = \begin{bmatrix} -3 & 2 & 0 \\ 2 & -3 & 0 \\ 0 & 0 & -5 \end{bmatrix}$

## Hint

Compute the determinants of the leading principal submatrices and compare their signs.

## Solution

(a) The principal minors are
$$|3| = 3, \qquad \begin{vmatrix} 3 & 1 \\ 1 & -1 \end{vmatrix} = -4, \qquad \det A = -19.$$
Since there is a positive and a negative determinant, $A$ is indefinite by Theorem 7.3.4(c).

(b) The principal minors are
$$|-3| = -3, \qquad \begin{vmatrix} -3 & 2 \\ 2 & -3 \end{vmatrix} = 5, \qquad \det A = -25.$$
The signs alternate $-$, $+$, $-$, starting with a negative value, so $A$ is negative definite by Theorem 7.3.4(b).
