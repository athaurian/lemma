---
id: "alin-uts-2024-q01"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "slides"
assessment_title: "Asistensi UTS Aljabar Linear Genap 2024/2025"
paper_slug: "alin-uts-2024"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "Benar"
    text: "Benar"
  - key: "Salah"
    text: "Salah"
correct_choice: "Benar"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi UTS Aljabar Linear Genap 2024-2025.pptx (slide 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck numbers this first item only implicitly: it is the unnumbered slide before the slide labelled 2."
---

## Problem

(Benar/Salah) A matriks berordo mxn dan $\operatorname{rank}(A) = m$, maka dapat dipastikan bahwa $n \ge m$

## Hint

The rank of an $m \times n$ matrix can never exceed its number of columns.

## Solution

**Benar.**

The rank of $A$ is the dimension of its row space, which is spanned by the $m$ rows of $A$ and lives inside $\mathbb{R}^n$. Hence
$$\operatorname{rank}(A) \le \min(m, n).$$
If $\operatorname{rank}(A) = m$, then $m \le \min(m,n)$, and in particular $m \le n$, that is $n \ge m$. Intuitively, $m$ linearly independent rows cannot fit in fewer than $m$ columns.