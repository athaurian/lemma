---
id: "alin-slides-08-2b-inverse-matriks-feb-2023-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Aljabar Matriks (bagian b) (08_2b, Feb 2023)"
paper_slug: "alin-slides-08-2b-inverse-matriks-feb-2023"
question_number: 7
question_label: "Latihan 6"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-08-2b-inverse-matriks-feb-2023-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/08_2b Inverse Matriks Feb 2023.pptx (slides 38-39)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Latihan 6.

Diberikan
$$A = \begin{pmatrix} 4 & 2 \\ 2 & 2 \end{pmatrix}.$$

Tentukan $A^{-1}$ dengan menerapkan operasi baris elementer pada matriks $[A \mid I]$ sampai $A$ tereduksi menjadi $I$.

## Hint

Form the augmented matrix $(A \mid I)$ and reduce the left block to the identity. Every row operation applied to the whole row turns the right block into $A^{-1}$.

## Solution

Start with
$$(A \mid I) = \left( \begin{array}{cc|cc} 4 & 2 & 1 & 0 \\ 2 & 2 & 0 & 1 \end{array} \right).$$

Step 1, $R_1 \leftarrow \frac{1}{4}R_1$:
$$\left( \begin{array}{cc|cc} 1 & \frac{1}{2} & \frac{1}{4} & 0 \\ 2 & 2 & 0 & 1 \end{array} \right).$$

Step 2, $R_2 \leftarrow R_2 - 2R_1$:
$$\left( \begin{array}{cc|cc} 1 & \frac{1}{2} & \frac{1}{4} & 0 \\ 0 & 1 & -\frac{1}{2} & 1 \end{array} \right).$$

Step 3, $R_1 \leftarrow R_1 - \frac{1}{2}R_2$:
$$\left( \begin{array}{cc|cc} 1 & 0 & \frac{1}{2} & -\frac{1}{2} \\ 0 & 1 & -\frac{1}{2} & 1 \end{array} \right).$$

The left block is now $I$, so the right block is the inverse:
$$A^{-1} = \begin{pmatrix} \frac{1}{2} & -\frac{1}{2} \\ -\frac{1}{2} & 1 \end{pmatrix},$$
which matches the answer printed on the slide. Check: $\det(A) = 4 \cdot 2 - 2 \cdot 2 = 4$ and $\frac{1}{4}\begin{pmatrix} 2 & -2 \\ -2 & 4 \end{pmatrix} = \begin{pmatrix} \frac{1}{2} & -\frac{1}{2} \\ -\frac{1}{2} & 1 \end{pmatrix}$.
