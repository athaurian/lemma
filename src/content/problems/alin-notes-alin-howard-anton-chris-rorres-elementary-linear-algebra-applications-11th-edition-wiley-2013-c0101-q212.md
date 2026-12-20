---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q212"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 0
question_label: "TF(f)"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 142)"
rubric_files: []
has_diagram: false
---
## Problem

TF. In parts (a)–(l) determine whether the statement is true or false, and justify your answer.

For every $n \times n$ matrix $A$, we have $A \cdot \operatorname{adj}(A) = (\det(A))I_n$.

## Hint

Compare the $(i,j)$ entry of the product with a cofactor expansion, and recall that a determinant with two equal rows vanishes.

## Solution

The $(i,j)$ entry of $A\operatorname{adj}(A)$ is $\sum_{k=1}^{n} a_{ik}C_{jk}$, where $C_{jk}$ is the cofactor of $a_{jk}$.

- If $i = j$, the sum is the cofactor expansion of $\det(A)$ along row $i$, so the entry is $\det(A)$.
- If $i \neq j$, the sum is the determinant of the matrix obtained from $A$ by replacing row $j$ with row $i$. That matrix has two equal rows, so its determinant is $0$.

Hence $A\operatorname{adj}(A) = (\det(A))I_n$. The argument also covers singular $A$, so the statement is true.
