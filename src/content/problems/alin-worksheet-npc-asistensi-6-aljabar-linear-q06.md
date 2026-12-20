---
id: "alin-worksheet-npc-asistensi-6-aljabar-linear-q06"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 6 Aljabar Linear (30 Oktober 2025)"
paper_slug: "alin-worksheet-npc-asistensi-6-aljabar-linear"
question_number: 6
question_label: "Slide 15"
points: null
language: "en"
topics:
  - "matrix-algebra"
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
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 6 Aljabar Linear.pdf (p. 15)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The question is repeated on slides 15 and 16 as animation frames and the deck prints no answer for it. The answer is derived from rank(D) = number of nonzero diagonal entries."
---

## Problem

If is a diagonal matrix $D$ in the size of $n \times n$ and $\operatorname{rank} D = n-1$, then there is a 0 in the main diagonal.

TRUE OR FALSE?

## Hint

For a diagonal matrix, count the nonzero entries on the diagonal. What does the rank tell you about that count?

## Solution

True. Write $D = \operatorname{diag}(d_1, \dots, d_n)$. A diagonal matrix is already in row echelon shape once zero rows are deleted, so

$$\operatorname{rank}(D) = \#\{i : d_i \neq 0\}.$$

If $\operatorname{rank}(D) = n-1$, exactly one diagonal entry is zero and the other $n-1$ are nonzero. In particular the main diagonal contains a 0. If every diagonal entry were nonzero, the rank would be $n$.