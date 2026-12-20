---
id: "alin-worksheet-npc-asistensi-4-aljabar-linear-pdf-q06"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 4 Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-4-aljabar-linear-pdf"
question_number: 6
question_label: "Slide 12"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 4 Aljabar Linear.pdf.pdf (p. 12)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The answer slide (p. 13) marks the statement False, arguing that S is not all of R^2 and is only a subspace. A subspace is itself a vector space, so the statement is mathematically True. The entry records True and the solution carries a Verification Note."
---

## Problem

Himpunan $S = \{(0,a) \mid a \text{ bilangan real}\}$ membentuk sebuah ruang vektor

True/False

## Hint

Use the subspace test in $R^2$: check the zero vector, closure under addition, and closure under scalar multiplication.

## Solution

**True.** $S$ is the $y$-axis in $R^2$, and it is a subspace of $R^2$. It contains $(0,0)$ by taking $a = 0$, and for $(0,a),(0,b) \in S$ and $k \in R$,
$$(0,a)+(0,b) = (0,a+b) \in S, \qquad k(0,a) = (0,ka) \in S.$$
Because $S$ is a subspace, it satisfies all vector-space axioms with the inherited operations: closure follows from the two formulas, and properties such as commutativity, associativity, and distributivity are valid in $R^2$ and so also in $S$. Concretely, $S$ is isomorphic to $R$ through $(0,a) \mapsto a$.

[Verification Note: The answer slide marks this False because $S$ is "bukan seluruh $R^2$" and "hanya subruang dari $R^2$". That reasoning is mistaken, since every subspace is a vector space under the inherited operations. The statement is True.]
