---
id: "alin-slides-08-2b-inverse-matriks-feb-2023-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Aljabar Matriks (bagian b) (08_2b, Feb 2023)"
paper_slug: "alin-slides-08-2b-inverse-matriks-feb-2023"
question_number: 8
question_label: "Latihan"
points: null
language: "id"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-08-2b-inverse-matriks-feb-2023-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/08_2b Inverse Matriks Feb 2023.pptx (slide 46)"
rubric_files: []
references:
  - kind: "problem"
    label: "Latihan 6"
    id: "alin-slides-08-2b-inverse-matriks-feb-2023-q07"
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "The slide prints the answer a = 2, b = 5 together with the inverse of the coefficient matrix."
---

## Problem

Latihan. Selesaikan SPL:
$$\begin{aligned} 4a + 2b &= 18 \\ 2a + 2b &= 14 \end{aligned}$$

## Hint

Write the system as $A\mathbf{x} = \mathbf{b}$ with $\mathbf{x} = \begin{pmatrix} a \\ b \end{pmatrix}$, invert the $2 \times 2$ coefficient matrix, and multiply: $\mathbf{x} = A^{-1}\mathbf{b}$.

## Solution

The system in matrix form is
$$\begin{pmatrix} 4 & 2 \\ 2 & 2 \end{pmatrix}\begin{pmatrix} a \\ b \end{pmatrix} = \begin{pmatrix} 18 \\ 14 \end{pmatrix}.$$

The coefficient matrix has determinant $4 \cdot 2 - 2 \cdot 2 = 4 \neq 0$, so
$$A^{-1} = \frac{1}{4}\begin{pmatrix} 2 & -2 \\ -2 & 4 \end{pmatrix} = \begin{pmatrix} \frac{1}{2} & -\frac{1}{2} \\ -\frac{1}{2} & 1 \end{pmatrix},$$
the same inverse found in Latihan 6.

Then
$$\begin{pmatrix} a \\ b \end{pmatrix} = A^{-1}\begin{pmatrix} 18 \\ 14 \end{pmatrix} = \begin{pmatrix} \frac{1}{2} & -\frac{1}{2} \\ -\frac{1}{2} & 1 \end{pmatrix}\begin{pmatrix} 18 \\ 14 \end{pmatrix} = \begin{pmatrix} 9 - 7 \\ -9 + 14 \end{pmatrix} = \begin{pmatrix} 2 \\ 5 \end{pmatrix}.$$

So $a = 2$ and $b = 5$, matching the answer printed on the slide. Check: $4(2) + 2(5) = 18$ and $2(2) + 2(5) = 14$.
