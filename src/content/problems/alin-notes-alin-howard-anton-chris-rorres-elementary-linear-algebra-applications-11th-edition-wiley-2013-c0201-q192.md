---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q192"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.5 (Dimension)"
paper_slug: "alin-anton-11e-es45"
question_number: 192
question_label: "T2"
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q192.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 229)"
rubric_files: []
has_diagram: false
---

## Problem

Find a basis for the row space of $A$ by starting at the top and successively removing each row that is a linear combination of its predecessors.
$$A = \begin{bmatrix} 3.4 & 2.2 & 1.0 & -1.8 \\ 2.1 & 3.6 & 4.0 & -3.4 \\ 8.9 & 8.0 & 6.0 & 7.0 \\ 7.6 & 9.4 & 9.0 & -8.6 \\ 1.0 & 2.2 & 0.0 & 2.2 \end{bmatrix}$$

## Hint

Compare the rank of the rows kept so far with the rank after adjoining the next row.

## Solution

Starting from the top:

- The first row $\mathbf{r}_1 = (3.4, 2.2, 1.0, -1.8)$ is kept.
- $\mathbf{r}_2 = (2.1, 3.6, 4.0, -3.4)$ is not a multiple of $\mathbf{r}_1$, so it is kept.
- $\mathbf{r}_3 = (8.9, 8.0, 6.0, 7.0)$ is not in $\operatorname{span}\{\mathbf{r}_1, \mathbf{r}_2\}$, so it is kept.
- $\mathbf{r}_4 = (7.6, 9.4, 9.0, -8.6)$ is a linear combination of $\mathbf{r}_1, \mathbf{r}_2, \mathbf{r}_3$, so it is removed.
- $\mathbf{r}_5 = (1.0, 2.2, 0.0, 2.2)$ is not in $\operatorname{span}\{\mathbf{r}_1, \mathbf{r}_2, \mathbf{r}_3\}$, so it is kept.

A basis for the row space is $\{\mathbf{r}_1, \mathbf{r}_2, \mathbf{r}_3, \mathbf{r}_5\}$, and the row space has dimension $4$.
