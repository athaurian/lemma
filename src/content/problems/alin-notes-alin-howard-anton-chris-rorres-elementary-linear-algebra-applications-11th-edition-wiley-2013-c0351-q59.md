---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q59"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.1, Exercise Set 6.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es61"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q59.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 367 / book p. 353)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9–10, compute the standard inner product on $M_{22}$ of the given matrices.

$$U = \begin{bmatrix} 3 & -2 \\ 4 & 8 \end{bmatrix}, \qquad V = \begin{bmatrix} -1 & 3 \\ 1 & 1 \end{bmatrix}$$

## Hint

The standard inner product on $M_{22}$ is $\langle U, V \rangle = \operatorname{tr}(U^T V)$, which equals the sum of the products of corresponding entries.

## Solution

For $2 \times 2$ matrices, $\langle U, V \rangle = \operatorname{tr}(U^T V) = u_1v_1 + u_2v_2 + u_3v_3 + u_4v_4$ is the entrywise product sum. Hence

$$\langle U, V \rangle = (3)(-1) + (-2)(3) + (4)(1) + (8)(1) = -3 - 6 + 4 + 8 = 3.$$
