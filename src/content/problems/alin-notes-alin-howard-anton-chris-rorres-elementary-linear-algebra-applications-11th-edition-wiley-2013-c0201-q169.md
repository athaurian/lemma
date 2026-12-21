---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q169"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.5 (Dimension)"
paper_slug: "alin-anton-11e-es45"
question_number: 169
question_label: "17"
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

Find a basis for the subspace of $\mathbb{R}^3$ that is spanned by the vectors
$$\mathbf{v}_1 = (1, 0, 0), \quad \mathbf{v}_2 = (1, 0, 1), \quad \mathbf{v}_3 = (2, 0, 1), \quad \mathbf{v}_4 = (0, 0, -1)$$

## Hint

All four vectors have second coordinate zero. Find the rank of the matrix with them as rows.

## Solution

Every vector of the span has the form $(x, 0, z)$ since all second coordinates are $0$. The vectors $\mathbf{v}_1 = (1, 0, 0)$ and $\mathbf{v}_2 = (1, 0, 1)$ are linearly independent and the others are combinations of them:
$$\mathbf{v}_3 = (2, 0, 1) = \mathbf{v}_1 + \mathbf{v}_2, \qquad \mathbf{v}_4 = (0, 0, -1) = \mathbf{v}_1 - \mathbf{v}_2.$$
Indeed $(1,0,0) + (1,0,1) = (2,0,1)$ and $(1,0,0) - (1,0,1) = (0,0,-1)$. Hence $\{\mathbf{v}_1, \mathbf{v}_2\}$ is a basis.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): 17. $\{\mathbf{v}_1, \mathbf{v}_2\}$ (the answer is not unique)
