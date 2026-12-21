---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-2, find $A^{*}$.

2. $A = \begin{bmatrix} 2i & 1-i & -1+i \\ 4 & 5-7i & -i \end{bmatrix}$

## Hint

$A^{*}$ is the conjugate transpose: conjugate each entry, then interchange rows and columns.

## Solution

Conjugating the entries of $A$ gives
$$\overline{A} = \begin{bmatrix} -2i & 1+i & -1-i \\ 4 & 5+7i & i \end{bmatrix}.$$
Transposing this $2 \times 3$ matrix produces the $3 \times 2$ matrix
$$A^{*} = \begin{bmatrix} -2i & 4 \\ 1+i & 5+7i \\ -1-i & i \end{bmatrix}.$$
