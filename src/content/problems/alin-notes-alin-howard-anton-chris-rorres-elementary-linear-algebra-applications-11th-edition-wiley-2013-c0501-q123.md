---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q123"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es95"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q123.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 538 / book p. 524)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-8, find a reduced singular value expansion of $A$.

7. The matrix $A$ in Exercise 3.

## Hint

Use $A = \sigma_1\mathbf{u}_1\mathbf{v}_1^T + \sigma_2\mathbf{u}_2\mathbf{v}_2^T$ with the two nonzero singular values.

## Solution

For $A = \begin{bmatrix} 6 & 4 \\ 0 & 0 \\ 4 & 0 \end{bmatrix}$ from Exercise 3, $\sigma_1 = 8$, $\sigma_2 = 2$, with
$$\mathbf{u}_1 = \frac{1}{\sqrt{5}}\begin{bmatrix} 2 \\ 0 \\ 1 \end{bmatrix}, \quad \mathbf{v}_1 = \frac{1}{\sqrt{5}}\begin{bmatrix} 2 \\ 1 \end{bmatrix}, \qquad \mathbf{u}_2 = \frac{1}{\sqrt{5}}\begin{bmatrix} 1 \\ 0 \\ -2 \end{bmatrix}, \quad \mathbf{v}_2 = \frac{1}{\sqrt{5}}\begin{bmatrix} -1 \\ 2 \end{bmatrix}.$$
Hence
$$A = 8\,\mathbf{u}_1\mathbf{v}_1^T + 2\,\mathbf{u}_2\mathbf{v}_2^T = \frac{8}{5}\begin{bmatrix} 4 & 2 \\ 0 & 0 \\ 2 & 1 \end{bmatrix} + \frac{2}{5}\begin{bmatrix} -1 & 2 \\ 0 & 0 \\ 2 & -4 \end{bmatrix} = \begin{bmatrix} 6 & 4 \\ 0 & 0 \\ 4 & 0 \end{bmatrix}.$$
