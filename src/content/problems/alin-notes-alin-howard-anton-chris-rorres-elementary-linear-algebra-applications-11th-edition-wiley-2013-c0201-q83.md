---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q83"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.3 (Linear Independence)"
paper_slug: "alin-anton-11e-es43"
question_number: 83
question_label: "11"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 211)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. A24, Answers to Exercises)"
has_diagram: false
---

## Problem

For which real values of $\lambda$ do the following vectors form a linearly dependent set in $\mathbb{R}^3$?
$$\mathbf{v}_1 = (\lambda, -\tfrac{1}{2}, -\tfrac{1}{2}), \quad \mathbf{v}_2 = (-\tfrac{1}{2}, \lambda, -\tfrac{1}{2}), \quad \mathbf{v}_3 = (-\tfrac{1}{2}, -\tfrac{1}{2}, \lambda)$$

## Hint

Set the determinant of the $3 \times 3$ matrix with rows $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ equal to zero.

## Solution

The vectors are dependent exactly when
$$\begin{vmatrix} \lambda & -\tfrac{1}{2} & -\tfrac{1}{2} \\ -\tfrac{1}{2} & \lambda & -\tfrac{1}{2} \\ -\tfrac{1}{2} & -\tfrac{1}{2} & \lambda \end{vmatrix} = 0.$$
Expanding, the determinant equals $\lambda^3 - \tfrac{3}{4}\lambda - \tfrac{1}{4} = (\lambda - 1)(\lambda + \tfrac{1}{2})^2$. Hence the vectors are linearly dependent exactly for
$$\lambda = -\tfrac{1}{2} \quad \text{or} \quad \lambda = 1.$$

## Rubric Notes

Official answer (Answers to Exercises, p. A24): 11. $\lambda = -\tfrac{1}{2}$, $\lambda = 1$
