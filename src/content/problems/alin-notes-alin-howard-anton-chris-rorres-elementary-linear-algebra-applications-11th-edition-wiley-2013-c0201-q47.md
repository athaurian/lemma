---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q47"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-11e-es42"
question_number: 47
question_label: "13"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 201)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. A23, Answers to Exercises)"
has_diagram: false
---

## Problem

Determine whether the following polynomials span $P_2$.
$$\mathbf{p}_1 = 1 - x + 2x^2, \quad \mathbf{p}_2 = 3 + x, \quad \mathbf{p}_3 = 5 - x + 4x^2, \quad \mathbf{p}_4 = -2 - 2x + 2x^2$$

## Hint

$P_2$ has dimension 3. Check the rank of the matrix of coefficients, and note any dependence among the four polynomials.

## Solution

Use the coefficient vectors in the basis $1, x, x^2$:
$$\mathbf{p}_1 = (1, -1, 2), \quad \mathbf{p}_2 = (3, 1, 0), \quad \mathbf{p}_3 = (5, -1, 4), \quad \mathbf{p}_4 = (-2, -2, 2).$$
Since $\mathbf{p}_4 = \mathbf{p}_1 - \mathbf{p}_2$, the span of all four equals the span of $\mathbf{p}_1, \mathbf{p}_2, \mathbf{p}_3$. But these are also dependent, as
$$\begin{vmatrix} 1 & 3 & 5 \\ -1 & 1 & -1 \\ 2 & 0 & 4 \end{vmatrix} = 0,$$
so the span has dimension at most 2, smaller than $\dim P_2 = 3$. The polynomials do not span $P_2$.

## Rubric Notes

Official answer (Answers to Exercises, p. A23): 13. The polynomials do not span $P_2$
