---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q117"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es95"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q117.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 538 / book p. 524)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-4, find a reduced singular value decomposition of $A$. [Note: Each matrix appears in Exercise Set 9.4, where you were asked to find its (unreduced) singular value decomposition.]
$$A = \begin{bmatrix} -2 & 2 \\ -1 & 1 \\ 2 & -2 \end{bmatrix}$$

## Hint

Keep only the nonzero singular values and the corresponding columns of $U$ and $V$ from the SVD in Exercise 9 of Section 9.4.

## Solution

From Exercise 9 of Section 9.4, the rank is $1$ and $\sigma_1 = 3\sqrt{2}$, with
$$\mathbf{u}_1 = \frac{1}{3}\begin{bmatrix} 2 \\ 1 \\ -2 \end{bmatrix}, \qquad \mathbf{v}_1 = \frac{1}{\sqrt{2}}\begin{bmatrix} -1 \\ 1 \end{bmatrix}.$$
The reduced singular value decomposition is
$$A = U_1\Sigma_1 V_1^T = \frac{1}{3}\begin{bmatrix} 2 \\ 1 \\ -2 \end{bmatrix}\begin{bmatrix} 3\sqrt{2} \end{bmatrix}\begin{bmatrix} -1/\sqrt{2} & 1/\sqrt{2} \end{bmatrix}.$$
