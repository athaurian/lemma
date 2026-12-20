---
id: "alin-worksheet-npc-asistensi-4-aljabar-linear-pdf-q02"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 4 Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-4-aljabar-linear-pdf"
question_number: 2
question_label: "Slide 4"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-4-aljabar-linear-pdf-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 4 Aljabar Linear.pdf.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Vektor $x = (1,0,0)$ ortogonal dengan subruang $W = \{(a,0,c) \mid a,c \in R\}$

True/False

## Hint

Orthogonal to a subspace means orthogonal to every vector in it. Compute $x \cdot w$ for a general $w = (a,0,c) \in W$ and see whether it is always zero.

## Solution

**False.** A vector $x$ is orthogonal to $W$ only if $x \cdot w = 0$ for every $w \in W$. For a general $w = (a,0,c) \in W$,
$$x \cdot w = (1)(a) + (0)(0) + (0)(c) = a.$$
This is zero only when $a = 0$, but $W$ also contains vectors with $a \ne 0$, for example $(1,0,0)$ itself. Since $x \cdot (1,0,0) = 1 \ne 0$, $x$ is not orthogonal to $W$. It is orthogonal only to the smaller subspace $\{(0,0,c) \mid c \in R\}$ of $W$.
