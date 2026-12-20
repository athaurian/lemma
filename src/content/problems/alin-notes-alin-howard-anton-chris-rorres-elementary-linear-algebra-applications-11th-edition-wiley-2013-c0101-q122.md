---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q122"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-11e-es21"
question_number: 0
question_label: "TF(h)"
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
correct_choice: "False"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 126)"
rubric_files: []
has_diagram: false
---

## Problem

(h) For every square matrix $A$ and every scalar $c$, it is true that $\det(cA) = c\det(A)$.

## Hint

Multiplying a matrix by $c$ multiplies every one of its $n$ rows by $c$.

## Solution

For an $n \times n$ matrix, $cA$ scales each of the $n$ rows by $c$, and a determinant is linear in each row. Hence
$$\det(cA) = c^{n} \det(A).$$
The claimed identity $\det(cA) = c\det(A)$ fails whenever $n \ge 2$ and $c \neq 0, 1$. For example, with $A = I_2$ and $c = 2$:
$$\det(2I_2) = \begin{vmatrix} 2 & 0 \\ 0 & 2 \end{vmatrix} = 4, \quad \text{but} \quad 2\det(I_2) = 2.$$

The statement is **False**.
