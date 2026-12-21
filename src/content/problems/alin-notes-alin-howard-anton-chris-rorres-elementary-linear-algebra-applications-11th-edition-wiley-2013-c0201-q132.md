---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q132"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.4 (Coordinates and Basis)"
paper_slug: "alin-anton-11e-es44"
question_number: 132
question_label: "18"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q132.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 220)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 17-18, first show that the set $S = \{\mathbf{p}_1, \mathbf{p}_2, \mathbf{p}_3\}$ is a basis for $P_2$, then express $\mathbf{p}$ as a linear combination of the vectors in $S$, and then find the coordinate vector of $\mathbf{p}$ relative to $S$.

$$\mathbf{p}_1 = 1 + 2x + x^2, \quad \mathbf{p}_2 = 2 + 9x, \quad \mathbf{p}_3 = 3 + 3x + 4x^2; \quad \mathbf{p} = 2 + 17x - 3x^2$$

## Hint

Solve the $3 \times 3$ system obtained by matching coefficients.

## Solution

The coefficient vectors are $\mathbf{p}_1 = (1, 2, 1)$, $\mathbf{p}_2 = (2, 9, 0)$, $\mathbf{p}_3 = (3, 3, 4)$, with nonzero determinant, so they form a basis for $P_2$.

Solving $c_1\mathbf{p}_1 + c_2\mathbf{p}_2 + c_3\mathbf{p}_3 = (2, 17, -3)$ gives $c_1 = 1$, $c_2 = 2$, $c_3 = -1$. Hence
$$\mathbf{p} = \mathbf{p}_1 + 2\mathbf{p}_2 - \mathbf{p}_3, \qquad (\mathbf{p})_S = (1, 2, -1).$$
