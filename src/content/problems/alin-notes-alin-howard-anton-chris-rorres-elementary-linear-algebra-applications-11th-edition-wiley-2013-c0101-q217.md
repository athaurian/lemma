---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q217"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 0
question_label: "TF(k)"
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

If $A$ is invertible, then $\operatorname{adj}(A)$ must also be invertible.

## Hint

Use $A\operatorname{adj}(A) = \det(A)I_n$ and the fact that $\det(A) \neq 0$.

## Solution

From $A\operatorname{adj}(A) = \det(A)I_n$ and invertibility of $A$,
$$\operatorname{adj}(A) = \det(A)\,A^{-1}.$$
Since $\det(A) \neq 0$ and $A^{-1}$ is invertible, $\operatorname{adj}(A)$ is a nonzero scalar multiple of an invertible matrix, hence invertible, with inverse $\frac{1}{\det(A)}A$.

Equivalently, $\det(\operatorname{adj}(A)) = \det(A)^{\,n-1} \neq 0$. The statement is true.
