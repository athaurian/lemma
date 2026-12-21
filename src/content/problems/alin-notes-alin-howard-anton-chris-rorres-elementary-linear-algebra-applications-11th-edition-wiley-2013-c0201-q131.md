---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q131"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.4 (Coordinates and Basis)"
paper_slug: "alin-anton-11e-es44"
question_number: 131
question_label: "17"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 220)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. A24, Answers to Exercises)"
has_diagram: false
---

## Problem

In Exercises 17-18, first show that the set $S = \{\mathbf{p}_1, \mathbf{p}_2, \mathbf{p}_3\}$ is a basis for $P_2$, then express $\mathbf{p}$ as a linear combination of the vectors in $S$, and then find the coordinate vector of $\mathbf{p}$ relative to $S$.

$$\mathbf{p}_1 = 1 + x + x^2, \quad \mathbf{p}_2 = x + x^2, \quad \mathbf{p}_3 = x^2; \quad \mathbf{p} = 7 - x + 2x^2$$

## Hint

The coefficient matrix is triangular: solve from the highest power down.

## Solution

The coefficient vectors are $\mathbf{p}_1 = (1, 1, 1)$, $\mathbf{p}_2 = (0, 1, 1)$, $\mathbf{p}_3 = (0, 0, 1)$. These form an upper triangular matrix with $1$s on the diagonal, so they are a basis of $P_2$.

For $\mathbf{p} = (7, -1, 2)$, from the $x^2$ coefficient $c_1 + c_2 + c_3 = 2$, the $x$ coefficient $c_1 + c_2 = -1$, and the constant $c_1 = 7$, we get $c_2 = -8$ and $c_3 = 3$. Hence
$$\mathbf{p} = 7\mathbf{p}_1 - 8\mathbf{p}_2 + 3\mathbf{p}_3, \qquad (\mathbf{p})_S = (7, -8, 3).$$

## Rubric Notes

Official answer (Answers to Exercises, p. A24): 17. $\mathbf{p} = 7\mathbf{p}_1 - 8\mathbf{p}_2 + 3\mathbf{p}_3$, $(\mathbf{p})_S = (7, -8, 3)$
