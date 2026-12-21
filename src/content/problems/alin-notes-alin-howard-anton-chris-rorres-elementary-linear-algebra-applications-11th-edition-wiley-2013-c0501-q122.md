---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q122"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es95"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q122.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 538 / book p. 524)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-8, find a reduced singular value expansion of $A$.

6. The matrix $A$ in Exercise 2.

## Hint

$A = \sigma_1\mathbf{u}_1\mathbf{v}_1^T$, using the reduced decomposition of Exercise 2.

## Solution

For $A = \begin{bmatrix} -2 & -1 & 2 \\ 2 & 1 & -2 \end{bmatrix}$ from Exercise 2, $\sigma_1 = 3\sqrt{2}$, $\mathbf{u}_1 = \frac{1}{\sqrt{2}}(1,-1)$ and $\mathbf{v}_1 = \frac{1}{3}(-2,-1,2)$. Hence
$$A = \sigma_1\mathbf{u}_1\mathbf{v}_1^T = 3\sqrt{2}\,\frac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ -1 \end{bmatrix}\frac{1}{3}\begin{bmatrix} -2 & -1 & 2 \end{bmatrix} = \begin{bmatrix} 1 \\ -1 \end{bmatrix}\begin{bmatrix} -2 & -1 & 2 \end{bmatrix} = \begin{bmatrix} -2 & -1 & 2 \\ 2 & 1 & -2 \end{bmatrix}.$$
