---
id: "alin-worksheet-npc-asistensi-7-aljabar-linear-q04"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 7 Aljabar Linear"
paper_slug: "alin-asistensi-7-2025"
question_number: 4
question_label: "Slide 8"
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
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 7 Aljabar Linear.pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "True/False slide. The deck's answer slide (p. 9) states False, with the handwritten computation (1,0,0)·(a,0,c) = a."
---

## Problem

Vektor $x = (1, 0, 0)$ ortogonal dengan subruang $W = \{(a, 0, c) \mid a,c \text{ bil. rill}\}$

## Hint

A vector is orthogonal to a subspace only when it is orthogonal to every vector in it. Is there a vector in $W$ that is not perpendicular to $x$?

## Solution

False. By definition, $x$ is orthogonal to $W$ when $\langle x,w \rangle = 0$ for every $w \in W$. For a general $w = (a,0,c) \in W$,

$$\langle (1,0,0), (a,0,c) \rangle = 1 \cdot a + 0 \cdot 0 + 0 \cdot c = a,$$

which is zero only when $a = 0$. For example $x$ itself belongs to $W$, taking $a = 1$ and $c = 0$, and $\langle x,x \rangle = 1 \neq 0$. So $x$ is orthogonal to the subspace $\{(0,0,c) \mid c \in R\}$ but not to all of $W$.