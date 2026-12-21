---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q51"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es91"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q51.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 513 / book p. 499)"
rubric_files: []
references:
  - kind: example
    label: "Example 2"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 510
    excerpt: |
      $A = \begin{bmatrix} 2 & 6 & 2 \\ -3 & -8 & 0 \\ 4 & 9 & 2 \end{bmatrix} = \begin{bmatrix} 2 & 0 & 0 \\ -3 & 1 & 0 \\ 4 & -3 & 7 \end{bmatrix}\begin{bmatrix} 1 & 3 & 1 \\ 0 & 1 & 3 \\ 0 & 0 & 1 \end{bmatrix}$
has_diagram: false
---

## Problem

In Exercises 7-8, an $LU$-decomposition of a matrix $A$ is given.

(a) Compute $L^{-1}$ and $U^{-1}$.

(b) Use the result in part (a) to find the inverse of $A$.

8. The $LU$-decomposition obtained in Example 2.

## Hint

Example 2 gives $A = \begin{bmatrix} 2 & 6 & 2 \\ -3 & -8 & 0 \\ 4 & 9 & 2 \end{bmatrix} = LU$ with $L = \begin{bmatrix} 2 & 0 & 0 \\ -3 & 1 & 0 \\ 4 & -3 & 7 \end{bmatrix}$ and $U = \begin{bmatrix} 1 & 3 & 1 \\ 0 & 1 & 3 \\ 0 & 0 & 1 \end{bmatrix}$. Use $A^{-1} = U^{-1}L^{-1}$.

## Solution

From Example 2,
$$L = \begin{bmatrix} 2 & 0 & 0 \\ -3 & 1 & 0 \\ 4 & -3 & 7 \end{bmatrix}, \qquad U = \begin{bmatrix} 1 & 3 & 1 \\ 0 & 1 & 3 \\ 0 & 0 & 1 \end{bmatrix}.$$

(a) Inverting the triangular factors:
$$L^{-1} = \begin{bmatrix} 1/2 & 0 & 0 \\ 3/2 & 1 & 0 \\ 5/14 & 3/7 & 1/7 \end{bmatrix}, \qquad U^{-1} = \begin{bmatrix} 1 & -3 & 8 \\ 0 & 1 & -3 \\ 0 & 0 & 1 \end{bmatrix}.$$

(b) $A^{-1} = U^{-1}L^{-1}$:
$$A^{-1} = \begin{bmatrix} -8/7 & 3/7 & 8/7 \\ 3/7 & -2/7 & -3/7 \\ 5/14 & 3/7 & 1/7 \end{bmatrix}.$$
