---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q120"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es95"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q120.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 538 / book p. 524)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-4, find a reduced singular value decomposition of $A$. [Note: Each matrix appears in Exercise Set 9.4, where you were asked to find its (unreduced) singular value decomposition.]
$$A = \begin{bmatrix} 1 & 0 \\ 1 & 1 \\ -1 & 1 \end{bmatrix}$$

## Hint

The rank is $2$, so drop the third column of $U$ and the third row of $\Sigma$.

## Solution

From Exercise 11 of Section 9.4,
$$U = \begin{bmatrix} 1/\sqrt{3} & 0 & 2/\sqrt{6} \\ 1/\sqrt{3} & 1/\sqrt{2} & -1/\sqrt{6} \\ -1/\sqrt{3} & 1/\sqrt{2} & 1/\sqrt{6} \end{bmatrix}, \qquad \Sigma = \begin{bmatrix} \sqrt{3} & 0 \\ 0 & \sqrt{2} \\ 0 & 0 \end{bmatrix}, \qquad V^T = I.$$
Since the rank is $2$, the reduced decomposition is
$$U_1 = \begin{bmatrix} 1/\sqrt{3} & 0 \\ 1/\sqrt{3} & 1/\sqrt{2} \\ -1/\sqrt{3} & 1/\sqrt{2} \end{bmatrix}, \qquad \Sigma_1 = \begin{bmatrix} \sqrt{3} & 0 \\ 0 & \sqrt{2} \end{bmatrix}, \qquad V_1^T = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$
