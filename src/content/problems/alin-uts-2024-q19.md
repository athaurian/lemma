---
id: "alin-uts-2024-q19"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "slides"
assessment_title: "Asistensi UTS Aljabar Linear Genap 2024/2025"
paper_slug: "alin-uts-2024"
question_number: 19
question_label: "19"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "Benar"
    text: "Benar"
  - key: "Salah"
    text: "Salah"
correct_choice: "Benar"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi UTS Aljabar Linear Genap 2024-2025.pptx (slides 50-53)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Benar/Salah) A adalah basis ruang vektor V. A adalah subset sebenarnya dari B, maka dapat disimpulkan $\operatorname{Span}(B) = V$ dan B bergantung linear

## Hint

Use $\operatorname{Span}(A) = V$ when $A \subseteq B$, and compare $|B|$ with $\dim V$.

## Solution

**Benar.**

Since $A$ is a basis, $A$ is linearly independent and $\operatorname{Span}(A) = V$.

- **$\operatorname{Span}(B) = V$.** Because $A \subseteq B$, every vector of $A$ is in $B$, so $\operatorname{Span}(A) \subseteq \operatorname{Span}(B)$. Hence $V = \operatorname{Span}(A) \subseteq \operatorname{Span}(B)$, while $\operatorname{Span}(B) \subseteq V$ always holds for $B \subseteq V$. Therefore $\operatorname{Span}(B) = V$.
- **$B$ is linearly dependent.** Since $A \subsetneq B$, $B$ has at least one vector not in $A$, so $|B| > |A| = \dim V$. Any set with more than $\dim V$ vectors in $V$ is linearly dependent, because the maximum size of a linearly independent set is the dimension.

So $B$ still spans $V$ but is no longer a basis, since it is linearly dependent.