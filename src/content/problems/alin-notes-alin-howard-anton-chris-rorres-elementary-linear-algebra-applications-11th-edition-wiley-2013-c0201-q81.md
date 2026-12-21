---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q81"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.3 (Linear Independence)"
paper_slug: "alin-anton-11e-es43"
question_number: 81
question_label: "9"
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

(a) Show that the three vectors $\mathbf{v}_1 = (0, 3, 1, -1)$, $\mathbf{v}_2 = (6, 0, 5, 1)$, and $\mathbf{v}_3 = (4, -7, 1, 3)$ form a linearly dependent set in $\mathbb{R}^4$.

(b) Express each vector in part (a) as a linear combination of the other two.

## Hint

Solve $c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3 = \mathbf{0}$ and find a nontrivial solution.

## Solution

(a) The equation $c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3 = \mathbf{0}$ gives the system
$$\begin{aligned} 6c_2 + 4c_3 &= 0 \\ 3c_1 - 7c_3 &= 0 \\ c_1 + 5c_2 + c_3 &= 0 \\ -c_1 + c_2 + 3c_3 &= 0 \end{aligned}$$
which has the nontrivial solution $c_1 = 7$, $c_2 = -2$, $c_3 = 3$. Hence $7\mathbf{v}_1 - 2\mathbf{v}_2 + 3\mathbf{v}_3 = \mathbf{0}$, and the set is linearly dependent.

(b) Solving that relation for each vector:
$$\mathbf{v}_1 = \tfrac{2}{7}\mathbf{v}_2 - \tfrac{3}{7}\mathbf{v}_3, \qquad \mathbf{v}_2 = \tfrac{7}{2}\mathbf{v}_1 + \tfrac{3}{2}\mathbf{v}_3, \qquad \mathbf{v}_3 = -\tfrac{7}{3}\mathbf{v}_1 + \tfrac{2}{3}\mathbf{v}_2.$$

## Rubric Notes

Official answer (Answers to Exercises, p. A24): 9. (b) $\mathbf{v}_1 = \tfrac{2}{7}\mathbf{v}_2 - \tfrac{3}{7}\mathbf{v}_3$, $\mathbf{v}_2 = \tfrac{7}{2}\mathbf{v}_1 + \tfrac{3}{2}\mathbf{v}_3$, $\mathbf{v}_3 = -\tfrac{7}{3}\mathbf{v}_1 + \tfrac{2}{3}\mathbf{v}_2$
