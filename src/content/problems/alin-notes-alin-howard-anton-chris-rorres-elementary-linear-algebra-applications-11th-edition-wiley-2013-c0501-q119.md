---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q119"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es95"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q119.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 538 / book p. 524)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-4, find a reduced singular value decomposition of $A$. [Note: Each matrix appears in Exercise Set 9.4, where you were asked to find its (unreduced) singular value decomposition.]
$$A = \begin{bmatrix} 6 & 4 \\ 0 & 0 \\ 4 & 0 \end{bmatrix}$$

## Hint

The rank is $2$, so the reduced decomposition keeps both singular values $8$ and $2$.

## Solution

From Exercise 12 of Section 9.4,
$$U = \begin{bmatrix} 2/\sqrt{5} & 1/\sqrt{5} & 0 \\ 0 & 0 & 1 \\ 1/\sqrt{5} & -2/\sqrt{5} & 0 \end{bmatrix}, \qquad \Sigma = \begin{bmatrix} 8 & 0 \\ 0 & 2 \\ 0 & 0 \end{bmatrix}, \qquad V^T = \frac{1}{\sqrt{5}}\begin{bmatrix} 2 & 1 \\ -1 & 2 \end{bmatrix}.$$
Since the rank is $2$, drop the third column of $U$ and the third row of $\Sigma$:
$$U_1 = \begin{bmatrix} 2/\sqrt{5} & 1/\sqrt{5} \\ 0 & 0 \\ 1/\sqrt{5} & -2/\sqrt{5} \end{bmatrix}, \qquad \Sigma_1 = \begin{bmatrix} 8 & 0 \\ 0 & 2 \end{bmatrix}, \qquad V_1^T = \frac{1}{\sqrt{5}}\begin{bmatrix} 2 & 1 \\ -1 & 2 \end{bmatrix}.$$
