---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.7 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 19
question_label: "4.7 Exercise 19"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q19.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 261 / book p. 247)"
rubric_files: []
references:
  - kind: "problem"
    label: "Exercise 10(b)"
    id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q10"
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 18–19, find a basis for the row space of $A$ that consists entirely of row vectors of $A$.

19. The matrix in Exercise 10(b).

## Hint

Take two independent rows of $A$: since the rank is 2, any two independent rows span the row space.

## Solution

For $A = \begin{bmatrix} 1 & 4 & 5 & 6 & 9 \\ 3 & -2 & 1 & 4 & -1 \\ -1 & 0 & -1 & -2 & -1 \\ 2 & 3 & 5 & 7 & 8 \end{bmatrix}$ from Exercise 10(b), the rank is 2 and the first two rows are linearly independent. Hence

$$\{(1, 4, 5, 6, 9),\ (3, -2, 1, 4, -1)\}$$

is a basis for the row space consisting of row vectors of $A$.
