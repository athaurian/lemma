---
id: "alin-uts-2024-q16"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "slides"
assessment_title: "Asistensi UTS Aljabar Linear Genap 2024/2025"
paper_slug: "alin-uts-2024"
question_number: 16
question_label: "16"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "mcq"
choices:
  - key: "a"
    text: "Semisal $\\mathbf{r} = (1,1,1,1)$ $\\Rightarrow$ $\\mathbf{r} + \\mathbf{a} = (1+1,\\ 1+34,\\ 1-3,\\ 1+5)$ $\\Rightarrow$ $\\mathbf{r} + \\mathbf{a} = (2,35,-2,6)$ $\\Rightarrow$ $\\mathbf{r} + \\mathbf{a} = (2,35,-2,6) \\notin R^4$ $\\therefore$ $\\mathbf{a}$ tidak memenuhi aksioma penjumlahan tertutup"
  - key: "b"
    text: "$\\Rightarrow$ $(r_1+s_1,\\ r_2+s_2,\\ r_3+s_3,\\ r_4+s_4) \\notin R^4$ $\\Rightarrow$ $\\mathbf{r} + \\mathbf{s} \\notin R^4$ Diketahui $\\mathbf{a} \\in R^4$ $\\therefore$ $\\mathbf{a}$ tidak memenuhi aksioma penjumlahan tertutup"
  - key: "c"
    text: "Semisal $\\mathbf{r} = (1,1,1,1)$ $\\Rightarrow$ $\\mathbf{r} + \\mathbf{a} = (1+1,\\ 1+34,\\ 1-3,\\ 1+5)$ $\\Rightarrow$ $\\mathbf{r} + \\mathbf{a} = (2,35,-2,6)$ $\\Rightarrow$ $\\mathbf{r} + \\mathbf{a} = (2,35,-2,6) \\in R^4$ $\\therefore$ $\\mathbf{a}$ memenuhi aksioma penjumlahan tertutup"
  - key: "d"
    text: "$\\Rightarrow$ $(r_1+s_1,\\ r_2+s_2,\\ r_3+s_3,\\ r_4+s_4) \\in R^4$ $\\Rightarrow$ $\\mathbf{r} + \\mathbf{s} \\in R^4$ Diketahui $\\mathbf{a} \\in R^4$ $\\therefore$ $\\mathbf{a}$ memenuhi aksioma penjumlahan tertutup"
correct_choice: "d"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi UTS Aljabar Linear Genap 2024-2025.pptx (slides 43-45)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Diberikan himpunan vektor di ruang $R^4 = \{(r_1, r_2, r_3, r_4) \mid r_1, r_2, r_3, r_4 \in R\}$ dan sebuah elemennya, yaitu $\mathbf{a} = (1, 34, -3, 5)$

Lengkapilah bagian kosong dengan penyajian umum pada pembuktian berikut ini yang menunjukkan bahwa $\mathbf{a}$ memenuhi atau tidak memenuhi aksioma penjumlahan tertutup. Buatlah kesimpulan yang tepat.

Semisal entitas $\mathbf{s} \in R^4$ dan $\mathbf{s} = (s_1, s_2, s_3, s_4)$

$\Rightarrow \mathbf{r} + \mathbf{s} = (r_1, r_2, r_3, r_4) + (s_1, s_2, s_3, s_4)$

$\Rightarrow \mathbf{r} + \mathbf{s} = (r_1 + s_1,\ r_2 + s_2,\ r_3 + s_3,\ r_4 + s_4)$

................

a. Semisal $\mathbf{r} = (1,1,1,1)$ $\Rightarrow$ $\mathbf{r} + \mathbf{a} = (1+1,\ 1+34,\ 1-3,\ 1+5)$ $\Rightarrow$ $\mathbf{r} + \mathbf{a} = (2,35,-2,6)$ $\Rightarrow$ $\mathbf{r} + \mathbf{a} = (2,35,-2,6) \notin R^4$ $\therefore$ $\mathbf{a}$ tidak memenuhi aksioma penjumlahan tertutup

b. $\Rightarrow$ $(r_1+s_1,\ r_2+s_2,\ r_3+s_3,\ r_4+s_4) \notin R^4$ $\Rightarrow$ $\mathbf{r} + \mathbf{s} \notin R^4$ Diketahui $\mathbf{a} \in R^4$ $\therefore$ $\mathbf{a}$ tidak memenuhi aksioma penjumlahan tertutup

c. Semisal $\mathbf{r} = (1,1,1,1)$ $\Rightarrow$ $\mathbf{r} + \mathbf{a} = (1+1,\ 1+34,\ 1-3,\ 1+5)$ $\Rightarrow$ $\mathbf{r} + \mathbf{a} = (2,35,-2,6)$ $\Rightarrow$ $\mathbf{r} + \mathbf{a} = (2,35,-2,6) \in R^4$ $\therefore$ $\mathbf{a}$ memenuhi aksioma penjumlahan tertutup

d. $\Rightarrow$ $(r_1+s_1,\ r_2+s_2,\ r_3+s_3,\ r_4+s_4) \in R^4$ $\Rightarrow$ $\mathbf{r} + \mathbf{s} \in R^4$ Diketahui $\mathbf{a} \in R^4$ $\therefore$ $\mathbf{a}$ memenuhi aksioma penjumlahan tertutup

## Hint

A proof of closure under addition must work for arbitrary vectors, not for one numerical example. A sum of two quadruples of real numbers is again a quadruple of real numbers.

## Solution

The answer is **d**.

Closure under addition means: whenever $\mathbf{r}, \mathbf{s} \in R^4$, their sum $\mathbf{r} + \mathbf{s}$ is again in $R^4$. Since $r_i, s_i \in R$ and $R$ is closed under addition, $r_i + s_i \in R$ for each $i$, hence
$$(r_1+s_1,\ r_2+s_2,\ r_3+s_3,\ r_4+s_4) \in R^4, \quad \text{that is,} \quad \mathbf{r} + \mathbf{s} \in R^4.$$
This is exactly what option d shows.

- **a** is wrong: $\mathbf{r} + \mathbf{a} = (2, 35, -2, 6)$ *is* an element of $R^4$, so the claimed conclusion $\notin R^4$ is false.
- **b** is wrong for the same reason: $(r_1+s_1, \ldots, r_4+s_4)$ is always in $R^4$.
- **c** computes only one special case with $\mathbf{r} = (1,1,1,1)$ and $\mathbf{a}$. A single example cannot prove a general axiom (though the computation itself is correct).