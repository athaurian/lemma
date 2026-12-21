---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q113"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 53
question_label: "53"
points: 1
language: "id"
topics:
  - "linear-systems"
  - "vector-spaces"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 37)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: True is selected, with no correction in the source."
---

## Problem

$A\mathbf{x} = 0$ adalah SPL homogen over-determined, maka nulitas$(A)$ pasti bernilai positif.

## Hint

Over-determined means more equations than unknowns. Does that force free variables?

## Solution

The statement is **False**. For $A$ of size $m \times n$ with $m > n$, the rank can still be $n$, for example $A = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$ with $m = 2$, $n = 1$. Then $A\mathbf{x} = 0$ forces $x = 0$ and the nullity is $n - \operatorname{rank}(A) = 0$. A positive nullity needs $\operatorname{rank}(A) < n$, which the over-determined shape does not guarantee.
