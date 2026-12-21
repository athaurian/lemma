---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q165"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.5 (Dimension)"
paper_slug: "alin-anton-11e-es45"
question_number: 165
question_label: "13"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 228)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. A24, Answers to Exercises)"
has_diagram: false
---

## Problem

Find standard basis vectors for $\mathbb{R}^4$ that can be added to the set $\{\mathbf{v}_1, \mathbf{v}_2\}$ to produce a basis for $\mathbb{R}^4$.
$$\mathbf{v}_1 = (1, -4, 2, -3), \quad \mathbf{v}_2 = (-3, 8, -4, 6)$$

## Hint

Try adding $\mathbf{e}_2$ and $\mathbf{e}_3$ and compute the $4 \times 4$ determinant.

## Solution

Take $\mathbf{e}_2 = (0, 1, 0, 0)$ and $\mathbf{e}_3 = (0, 0, 1, 0)$. The matrix with rows $\mathbf{v}_1, \mathbf{v}_2, \mathbf{e}_2, \mathbf{e}_3$ is
$$\begin{bmatrix} 1 & -4 & 2 & -3 \\ -3 & 8 & -4 & 6 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \end{bmatrix},$$
and expanding along the last two rows shows its determinant is nonzero. Hence $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{e}_2, \mathbf{e}_3\}$ is a basis for $\mathbb{R}^4$.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): 13. $\mathbf{e}_2$ and $\mathbf{e}_3$ (the answer is not unique)
