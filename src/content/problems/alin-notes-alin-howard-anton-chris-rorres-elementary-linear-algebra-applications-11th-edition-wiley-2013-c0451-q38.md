---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q38"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 35
question_label: "35"
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q38.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 458 / book p. 444)"
rubric_files: []
has_diagram: false
---

## Problem

35. Find a $2 \times 2$ matrix that is both Hermitian and unitary and whose entries are not all real numbers.

## Hint

From Exercise 34 such a matrix must satisfy $A^2 = I$. Try a matrix with entries $0$ on the diagonal and a complex number of modulus $1$ off it.

## Solution

Take
$$A = \begin{bmatrix} 0 & i \\ -i & 0 \end{bmatrix}.$$
It is Hermitian because $A^{*} = \begin{bmatrix} 0 & \overline{-i} \\ \overline{i} & 0 \end{bmatrix} = \begin{bmatrix} 0 & i \\ -i & 0 \end{bmatrix} = A$, and it is unitary because
$$A^{*}A = A^2 = \begin{bmatrix} 0 & i \\ -i & 0 \end{bmatrix}\begin{bmatrix} 0 & i \\ -i & 0 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = I.$$
Its entries include $i$ and $-i$, so they are not all real.
