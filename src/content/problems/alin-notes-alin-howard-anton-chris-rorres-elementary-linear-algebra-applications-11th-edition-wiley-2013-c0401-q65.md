---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q65"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex71"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q65.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 421 / book p. 407)"
rubric_files: []
has_diagram: false
---

## Problem

8. Let $T_A : R^3 \to R^3$ be multiplication by the orthogonal matrix in Exercise 6. Find $T_A(\mathbf{x})$ for the vector $\mathbf{x} = (0, 1, 4)$, and confirm that $\|T_A(\mathbf{x})\| = \|\mathbf{x}\|$ relative to the Euclidean inner product on $R^3$.

## Hint

Compute $A\mathbf{x}$ and compare norms.

## Solution

With $A$ from Exercise 6,
$$A\mathbf{x} = \begin{bmatrix} -\frac{1}{3} & \frac{2}{3} & \frac{2}{3} \\ \frac{2}{3} & -\frac{1}{3} & \frac{2}{3} \\ \frac{2}{3} & \frac{2}{3} & -\frac{1}{3} \end{bmatrix}\begin{bmatrix} 0 \\ 1 \\ 4 \end{bmatrix} = \begin{bmatrix} \frac{10}{3} \\ \frac{7}{3} \\ -\frac{2}{3} \end{bmatrix}.$$
Then
$$\|A\mathbf{x}\|^2 = \frac{100+49+4}{9} = 17 = 0 + 1 + 16 = \|\mathbf{x}\|^2.$$
