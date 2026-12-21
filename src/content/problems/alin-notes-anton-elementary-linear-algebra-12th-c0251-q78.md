---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q78"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.6 (Dimension)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 78
question_label: "4.6 Exercise 13"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q78.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 269 / book p. 255)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find standard basis vectors for $\mathbb{R}^4$ that can be added to the set $\{\mathbf{v}_1, \mathbf{v}_2\}$ to produce a basis for $\mathbb{R}^4$.
$$\mathbf{v}_1 = (1, -4, 2, -3), \quad \mathbf{v}_2 = (-3, 8, -4, 6)$$

## Hint

Try $\mathbf{e}_3$ and $\mathbf{e}_4$: the given vectors already have nonzero third and fourth components, so the standard vectors in those slots complete them.

## Solution

Take $\mathbf{e}_3 = (0, 0, 1, 0)$ and $\mathbf{e}_4 = (0, 0, 0, 1)$. Then
$$\det[\mathbf{v}_1 \mid \mathbf{v}_2 \mid \mathbf{e}_3 \mid \mathbf{e}_4] = \det\begin{bmatrix} 1 & -3 & 0 & 0 \\ -4 & 8 & 0 & 0 \\ 2 & -4 & 1 & 0 \\ -3 & 6 & 0 & 1 \end{bmatrix} = \det\begin{bmatrix} 1 & -3 \\ -4 & 8 \end{bmatrix} = -4 \neq 0,$$
so $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{e}_3, \mathbf{e}_4\}$ is a basis for $\mathbb{R}^4$.

The pair $\{\mathbf{e}_1, \mathbf{e}_2\}$ would not work: $\mathbf{a}(1, -4, 2, -3) + \mathbf{b}(-3, 8, -4, 6) + \mathbf{c}\mathbf{e}_1 + \mathbf{d}\mathbf{e}_2 = \mathbf{0}$ has the nontrivial solution $a = 2$, $b = 1$, $c = 1$, $d = 0$, so these four vectors are linearly dependent.
