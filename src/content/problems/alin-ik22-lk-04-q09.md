---
id: "alin-ik22-lk-04-q09"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Basis, Ruang Baris, Ruang Kolom, Ruang Null (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-04"
question_number: 9
question_label: "B4"
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "SALAH"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK4_Basis CollRowNull April 2023 revKMJ.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$A$ dan $B$ subset dari ruang vektor $V$. Diketahui $span(A) = span(B)$, maka dapat disimpulkan $A = B$.

## Hint

A span forgets which vectors generated it. Look for two different sets with the same span.

## Solution

**SALAH.** Equal spans do not force equal sets. In $V = \mathbb{R}^2$ take

$$A = \{(1,0)\} \quad \text{and} \quad B = \{(1,0), (2,0)\}.$$

Both span the same subspace, $span(A) = span(B) = \{(c,0) : c \in \mathbb{R}\}$, but $A \ne B$ since $(2,0) \in B$ and $(2,0) \notin A$. The same happens with two independent generating sets, for example $\{(1,0),(0,1)\}$ and $\{(1,1),(1,-1)\}$, which both span $\mathbb{R}^2$.
