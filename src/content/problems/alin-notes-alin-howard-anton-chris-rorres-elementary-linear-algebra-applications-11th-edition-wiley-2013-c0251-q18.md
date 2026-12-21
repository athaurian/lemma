---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.7 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 18
question_label: "4.7 Exercise 18"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q18.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 261 / book p. 247)"
rubric_files: []
references:
  - kind: "problem"
    label: "Exercise 10(a)"
    id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q10"
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 18–19, find a basis for the row space of $A$ that consists entirely of row vectors of $A$.

18. The matrix in Exercise 10(a).

## Hint

Keep the rows of $A$ that survive as nonzero rows during elimination, and discard rows that become zero.

## Solution

For $A = \begin{bmatrix} 1 & 4 & 5 & 2 \\ 2 & 1 & 3 & 0 \\ -1 & 3 & 2 & 2 \end{bmatrix}$ from Exercise 10(a), the first two rows are linearly independent and the third is their difference, $\mathbf{r}_3 = \mathbf{r}_1 - \mathbf{r}_2$. Hence a basis of the row space made of row vectors of $A$ is

$$\{(1, 4, 5, 2),\ (2, 1, 3, 0)\}.$$
