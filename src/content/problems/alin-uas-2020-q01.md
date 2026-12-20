---
id: "alin-uas-2020-q01"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "UAS Aljabar Linear (2020/2021)"
paper_slug: "alin-uas-2020"
question_number: 1
question_label: "1"
points: 10
language: "id"
topics:
  - "inner-product-spaces"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-uas-2020-q01.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Esai_UAS_Alin_Gsl_2020-2021.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No official rubric exists for this exam. The answer was checked with SymPy in the verification script."
  - "Academic year and term come from the header printed on the question sheet, 'Semester Gasal 2020/2021'."
---

## Problem

Tentukan persamaan garis yang paling cocok menyajikan data-data berikut ini: $(0,-1)$, $(2,0)$, $(1,-3)$. Jawaban menggunakan gambar berskala tidak dinilai.

## Hint

Write the line as $y = ax + b$ and form the overdetermined system $A\mathbf{u} = \mathbf{y}$. The best-fitting line solves the normal equations $A^T A\,\mathbf{u} = A^T\mathbf{y}$, the least-squares problem for this data.

## Solution

Write the fitting line as $y = ax + b$ with unknown coefficient vector $\mathbf{u} = \begin{bmatrix} a \\ b \end{bmatrix}$. Each data point $(x_i, y_i)$ gives one equation $ax_i + b = y_i$, so

$$A = \begin{bmatrix} 0 & 1 \\ 2 & 1 \\ 1 & 1 \end{bmatrix}, \qquad \mathbf{u} = \begin{bmatrix} a \\ b \end{bmatrix}, \qquad \mathbf{y} = \begin{bmatrix} -1 \\ 0 \\ -3 \end{bmatrix}.$$

The three points are not collinear, so $A\mathbf{u} = \mathbf{y}$ is inconsistent, and we solve the normal equations $A^T A\,\mathbf{u} = A^T\mathbf{y}$:

$$A^T A = \begin{bmatrix} 5 & 3 \\ 3 & 3 \end{bmatrix}, \qquad A^T \mathbf{y} = \begin{bmatrix} -3 \\ -4 \end{bmatrix}.$$

That gives the linear system

$$5a + 3b = -3, \qquad 3a + 3b = -4.$$

Subtracting the second equation from the first yields $2a = 1$, so $a = \frac{1}{2}$. Substituting back, $3\left(\frac{1}{2}\right) + 3b = -4$, hence $3b = -\frac{11}{2}$ and $b = -\frac{11}{6}$.

$$\boxed{y = \frac{1}{2}x - \frac{11}{6}}$$

Equivalently $3x - 6y - 11 = 0$.
