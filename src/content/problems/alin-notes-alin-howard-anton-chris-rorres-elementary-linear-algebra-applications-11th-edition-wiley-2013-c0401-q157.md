---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q157"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex73"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 442 / book p. 428)"
rubric_files: []
has_diagram: false
---

## Problem

32. Express the quadratic form $(c_1x_1 + c_2x_2 + \cdots + c_nx_n)^2$ in the matrix notation $\mathbf{x}^TA\mathbf{x}$, where $A$ is symmetric.

## Hint

Write the linear expression as $\mathbf{c}^T\mathbf{x}$ and square it.

## Solution

Let $\mathbf{c} = (c_1, \dots, c_n)^T$. Then
$$(c_1x_1 + \cdots + c_nx_n)^2 = (\mathbf{c}^T\mathbf{x})^2 = \mathbf{x}^T\mathbf{c}\mathbf{c}^T\mathbf{x} = \mathbf{x}^TA\mathbf{x}$$
with
$$A = \mathbf{c}\mathbf{c}^T = \begin{bmatrix} c_1^2 & c_1c_2 & \cdots & c_1c_n \\ c_2c_1 & c_2^2 & \cdots & c_2c_n \\ \vdots & \vdots & & \vdots \\ c_nc_1 & c_nc_2 & \cdots & c_n^2 \end{bmatrix}.$$
The matrix $A$ is symmetric because $(c_ic_j) = (c_jc_i)$.
