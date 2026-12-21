---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q53"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-supp6"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "inner-product-spaces"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q53.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 414 / book p. 400)"
rubric_files: []
has_diagram: false
---

## Problem

17. Is there any value of $s$ for which $x_1 = 1$ and $x_2 = 2$ is the least squares solution of the following linear system? Explain your reasoning.
$$\begin{aligned} x_1 - x_2 &= 1 \\ 2x_1 + 3x_2 &= 1 \\ 4x_1 + 5x_2 &= s \end{aligned}$$

## Hint

Plug $\mathbf{x} = (1,2)^T$ into the normal equations $A^TA\mathbf{x} = A^T\mathbf{b}$ and see whether the resulting equations for $s$ agree.

## Solution

For $A = \begin{bmatrix} 1 & -1 \\ 2 & 3 \\ 4 & 5 \end{bmatrix}$ and $\mathbf{b} = \begin{bmatrix} 1 \\ 1 \\ s \end{bmatrix}$,
$$A^TA = \begin{bmatrix} 21 & 25 \\ 25 & 35 \end{bmatrix}, \qquad A^T\mathbf{b} = \begin{bmatrix} 3 + 4s \\ 2 + 5s \end{bmatrix}.$$
The normal equations at $\mathbf{x} = (1,2)^T$ read
$$A^TA\begin{bmatrix} 1 \\ 2 \end{bmatrix} = \begin{bmatrix} 71 \\ 95 \end{bmatrix},$$
so we would need $3 + 4s = 71$ and $2 + 5s = 95$, that is, $s = 17$ and $s = 93/5$. These disagree, so no value of $s$ works.
