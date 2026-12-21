---
id: "alin-slides-08-2b-inverse-matriks-feb-2023-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Aljabar Matriks (bagian b) (08_2b, Feb 2023)"
paper_slug: "alin-slides-08-2b-inverse-matriks-feb-2023"
question_number: 1
question_label: "Latihan 1"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-08-2b-inverse-matriks-feb-2023-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/08_2b Inverse Matriks Feb 2023.pptx (slide 8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Latihan 1: Inverse matriks $2 \times 2$.

Diberikan matriks
$$A = \begin{pmatrix} 3 & 1 \\ 4 & 2 \end{pmatrix}.$$

Tentukan $A^{-1}$ (jika ada).

## Hint

For a $2 \times 2$ matrix, first compute $ad - bc$. If it is nonzero the inverse is $\frac{1}{ad-bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$, otherwise no inverse exists.

## Solution

For $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix} = \begin{pmatrix} 3 & 1 \\ 4 & 2 \end{pmatrix}$ we have
$$ad - bc = 3 \cdot 2 - 1 \cdot 4 = 6 - 4 = 2 \neq 0,$$
so $A$ is invertible. The formula printed on the slide gives
$$A^{-1} = \frac{1}{ad-bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix} = \frac{1}{2}\begin{pmatrix} 2 & -1 \\ -4 & 3 \end{pmatrix} = \begin{pmatrix} 1 & -\frac{1}{2} \\ -2 & \frac{3}{2} \end{pmatrix}.$$
This matches the answer printed on the slide. Check:
$$A A^{-1} = \begin{pmatrix} 3 & 1 \\ 4 & 2 \end{pmatrix}\begin{pmatrix} 1 & -\frac{1}{2} \\ -2 & \frac{3}{2} \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}.$$
