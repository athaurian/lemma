---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q167"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.5 (Dimension)"
paper_slug: "alin-anton-11e-es45"
question_number: 167
question_label: "15"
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

The vectors $\mathbf{v}_1 = (1, -2, 3)$ and $\mathbf{v}_2 = (0, 5, -3)$ are linearly independent. Enlarge $\{\mathbf{v}_1, \mathbf{v}_2\}$ to a basis for $\mathbb{R}^3$.

## Hint

Add a standard unit vector that is not in the span of the two.

## Solution

Add $\mathbf{e}_1 = (1, 0, 0)$. The determinant
$$\begin{vmatrix} 1 & -2 & 3 \\ 0 & 5 & -3 \\ 1 & 0 & 0 \end{vmatrix} \neq 0,$$
so $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{e}_1\}$ is a basis for $\mathbb{R}^3$.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): 15. $\mathbf{v}_1$, $\mathbf{v}_2$, and $\mathbf{e}_1$ form a basis for $\mathbb{R}^3$ (the answer is not unique)
