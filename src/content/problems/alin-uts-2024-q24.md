---
id: "alin-uts-2024-q24"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "slides"
assessment_title: "Asistensi UTS Aljabar Linear Genap 2024/2025"
paper_slug: "alin-uts-2024"
question_number: 24
question_label: "24"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi UTS Aljabar Linear Genap 2024-2025.pptx (slides 63-64)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

S adalah himpunan semua matriks nxn yang memiliki trace = 0. Periksa apakah S merupakan subruang dari $M_{n \times n}$ dengan operasi jumlahan dan perkalian skalar standar!

## Hint

Use the three subspace conditions and the linearity of the trace: $\operatorname{tr}(A+B) = \operatorname{tr}(A) + \operatorname{tr}(B)$ and $\operatorname{tr}(kA) = k\operatorname{tr}(A)$.

## Solution

**Yes, $S = \{M \in M_{n \times n} : \operatorname{tr}(M) = 0\}$ is a subspace of $M_{n \times n}$.**

Recall that $\operatorname{tr}(M) = \sum_{i=1}^{n} m_{ii}$ is linear in $M$.

1. **Nonempty (contains the zero matrix).** $\operatorname{tr}(0) = \sum_{i=1}^n 0 = 0$, so the zero matrix lies in $S$. In particular $S \neq \varnothing$.
2. **Closed under addition.** If $A, B \in S$, then
   $$\operatorname{tr}(A+B) = \operatorname{tr}(A) + \operatorname{tr}(B) = 0 + 0 = 0,$$
   so $A + B \in S$.
3. **Closed under scalar multiplication.** If $A \in S$ and $k \in \mathbb{R}$, then
   $$\operatorname{tr}(kA) = k\operatorname{tr}(A) = k \cdot 0 = 0,$$
   so $kA \in S$.

Since $S$ is a nonempty subset of $M_{n \times n}$ closed under addition and scalar multiplication, it is a subspace. (It is the kernel of the linear map $\operatorname{tr} : M_{n \times n} \to \mathbb{R}$, and it has dimension $n^2 - 1$.)