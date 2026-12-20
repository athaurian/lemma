---
id: "alin-notes-2-b-inverse-matriks-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.b Inverse Matriks"
paper_slug: "alin-notes-2-b-inverse-matriks"
question_number: 1
question_label: "Latihan 1"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-2-b-inverse-matriks-q01.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/2.b Inverse Matriks.pdf (p. 8)"
rubric_files: []
has_diagram: false
---

## Problem

$$A = \begin{pmatrix} 3 & 1 \\ 4 & 2 \end{pmatrix}$$

Tentukan $A^{-1}$ (jika ada).

## Hint

For a $2 \times 2$ matrix use $A^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$, and check first that $ad - bc \neq 0$.

## Solution

Here $a = 3$, $b = 1$, $c = 4$, and $d = 2$, so

$$ad - bc = 3 \cdot 2 - 1 \cdot 4 = 6 - 4 = 2 \neq 0,$$

and the inverse exists. Substituting into the formula,

$$A^{-1} = \frac{1}{2}\begin{pmatrix} 2 & -1 \\ -4 & 3 \end{pmatrix} = \begin{pmatrix} 1 & -\frac{1}{2} \\ -2 & \frac{3}{2} \end{pmatrix}.$$

Check:

$$A A^{-1} = \begin{pmatrix} 3 & 1 \\ 4 & 2 \end{pmatrix}\begin{pmatrix} 1 & -\frac{1}{2} \\ -2 & \frac{3}{2} \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}.$$