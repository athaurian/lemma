---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q124"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-11e-es21"
question_number: 0
question_label: "TF(j)"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 126)"
rubric_files: []
has_diagram: false
---

## Problem

(j) For every $2 \times 2$ matrix $A$ it is true that $\det(A^2) = (\det(A))^2$.

## Hint

Use the multiplicative property of determinants on $A^2 = A \cdot A$.

## Solution

Since $A^2 = A \cdot A$ and $\det(XY) = \det(X)\det(Y)$ for square matrices of the same size,
$$\det(A^2) = \det(A \cdot A) = \det(A)\det(A) = (\det(A))^2.$$

The statement is **True**.
