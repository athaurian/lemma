---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q77"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 17
question_label: "17"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 26)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: False is selected and highlighted."
  - "The trailing '(S)' is kept verbatim from the source."
---

## Problem

$A$ matriks persegi $n \times n$ dengan entri-entri real, maka $A$ mempunyai paling banyak $n$ nilai eigen real berbeda dan paling sedikit satu nilai eigen real. (S)

## Hint

A real polynomial of degree $n$ has at most $n$ real roots, but it may have none. Try a rotation.

## Solution

The statement is **False**. It is true that $A$ has at most $n$ distinct real eigenvalues, since the characteristic polynomial has degree $n$. But it need not have a real eigenvalue: a rotation of $R^{2}$ by $90^{\circ}$ has matrix $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ and characteristic polynomial $\lambda^{2} + 1$, with eigenvalues $\pm i$. A real eigenvalue exists only when $n$ is odd (the real characteristic polynomial has degree $n$).
