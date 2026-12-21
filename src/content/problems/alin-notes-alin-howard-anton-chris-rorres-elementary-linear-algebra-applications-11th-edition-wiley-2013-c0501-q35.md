---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q35"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch8sup"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q35.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 503 / book p. 489)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that $T : V \to V$ is a linear operator, and $B$ is a basis for $V$ for which
$$[T(\mathbf{x})]_B = \begin{bmatrix} x_1 - x_2 + x_3 \\ x_2 \\ x_1 - x_3 \end{bmatrix} \quad \text{if } [\mathbf{x}]_B = \begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix}.$$
Find $[T]_B$.

## Hint

The columns of $[T]_B$ are the coordinate vectors of $T$ applied to the basis vectors, that is, the formula evaluated at $\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3$.

## Solution

The coordinate formula is $[T(\mathbf{x})]_B = A[\mathbf{x}]_B$ with
$$A = \begin{bmatrix} 1 & -1 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & -1 \end{bmatrix}.$$
Since $[T]_B$ is exactly the matrix of this coordinate formula,
$$[T]_B = \begin{bmatrix} 1 & -1 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & -1 \end{bmatrix}.$$
