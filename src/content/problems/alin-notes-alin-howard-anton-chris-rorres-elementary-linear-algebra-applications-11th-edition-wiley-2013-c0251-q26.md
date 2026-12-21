---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q26"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.7 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 26
question_label: "4.7 Exercise 26"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 262 / book p. 248)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove Theorem 4.7.4: elementary row operations do not change the row space of a matrix.

## Hint

An elementary row operation replaces the rows by linear combinations of them, and it can be undone.

## Solution

Let $A$ be an $m \times n$ matrix and let $E$ be an $m \times m$ elementary matrix, so $EA$ is the result of applying one elementary row operation to $A$.

Every row of $EA$ is a linear combination of the rows of $A$, because the $i$-th row of $EA$ is $\sum_j e_{ij} \mathbf{r}_j$, where $\mathbf{r}_j$ is the $j$-th row of $A$. Hence the row space of $EA$ is contained in the row space of $A$.

Elementary matrices are invertible and $E^{-1}$ is again elementary, with $A = E^{-1}(EA)$. The same argument applied to $EA$ shows that the row space of $A$ is contained in the row space of $EA$.

The two inclusions give $\operatorname{row}(EA) = \operatorname{row}(A)$, so elementary row operations do not change the row space. $\blacksquare$
