---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q153"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex73"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q153.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 442 / book p. 428)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 27-28, use Theorem 7.3.4 to classify the matrix as positive definite, negative definite, or indefinite.

28. (a) $A = \begin{bmatrix} 4 & 1 & -1 \\ 1 & 2 & 1 \\ -1 & 1 & 2 \end{bmatrix}$
(b) $A = \begin{bmatrix} -4 & -1 & 1 \\ -1 & -2 & -1 \\ 1 & -1 & -2 \end{bmatrix}$

## Hint

Compute the leading principal minors and compare their signs.

## Solution

(a) The principal minors are
$$|4| = 4, \qquad \begin{vmatrix} 4 & 1 \\ 1 & 2 \end{vmatrix} = 7, \qquad \det A = 6.$$
All are positive, so $A$ is positive definite by Theorem 7.3.4(a).

(b) The principal minors are
$$|-4| = -4, \qquad \begin{vmatrix} -4 & -1 \\ -1 & -2 \end{vmatrix} = 7, \qquad \det A = -6.$$
There is a positive and a negative determinant, and the signs do not alternate starting with a negative value, so $A$ is indefinite by Theorem 7.3.4(c).
