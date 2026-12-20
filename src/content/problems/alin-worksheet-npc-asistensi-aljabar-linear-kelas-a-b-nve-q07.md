---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-nve-q07"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Ke-5 (20 November 2025)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-nve"
question_number: 7
question_label: "07"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
rubric_files: []
has_diagram: false
audit_notes:
  - "The answer slide (p. 19) mixes in facts that hold for every n x n matrix, such as the characteristic polynomial having degree n. The solution keeps the slide's list and states the rigorous equivalence."
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (NVE).pdf (p. 18)"
---

## Problem

Matriks $A$ berordo $n \times n$ dengan multiplisitas geometrinya bernilai $n$, maka (sebutkan 5 kalimat yang ekuivalen)

## Hint

Use the chain $1 \le \dim E_\lambda \le m_a(\lambda)$ and the fact that the algebraic multiplicities add up to $n$.

## Solution

Write $m_g(\lambda) = \dim E_\lambda$ and $m_a(\lambda)$ for the geometric and algebraic multiplicities. For every eigenvalue $\lambda$ of an $n \times n$ matrix,

$$1 \le m_g(\lambda) \le m_a(\lambda), \qquad \sum_{\lambda} m_a(\lambda) = n,$$

where the sum is over the complex eigenvalues counted with multiplicity. Reading the hypothesis as $\sum_\lambda m_g(\lambda) = n$, the following five statements are equivalent.

1. $A$ dapat didiagonalkan.
2. $m_g(\lambda) = m_a(\lambda)$ untuk setiap nilai eigen $\lambda$.
3. $\mathbb{R}^n$ mempunyai basis yang terdiri dari vektor-vektor eigen dari $A$.
4. $A$ similar (serupa) dengan suatu matriks diagonal, yaitu $A = PDP^{-1}$ dengan $D$ diagonal.
5. $A$ mempunyai $n$ vektor eigen yang bebas linear.

**Why.** Since $\sum m_a = n$ and $m_g \le m_a$ termwise, $\sum m_g = n$ exactly when $m_g(\lambda) = m_a(\lambda)$ for every $\lambda$, which is Theorem 7.4 and gives 1 $\iff$ 2. Statement 3 means exactly that the eigenspaces together contain $n$ independent vectors, that is $\sum m_g = n$, so 3 $\iff$ 5 $\iff \sum m_g = n$. Finally $A = PDP^{-1}$ with $D$ diagonal holds exactly when the columns of $P$ are $n$ independent eigenvectors, so 1 $\iff$ 4.

If instead the phrase means that one single eigenspace has dimension $n$, say $m_g(\lambda_0) = n$, then $E_{\lambda_0} = \mathbb{R}^n$ and $A = \lambda_0 I$ is already diagonal, with $m_a(\lambda_0) = n$ and characteristic polynomial $(x - \lambda_0)^n$.

The answer slide (p. 19) lists:

- A dapat didiagonalkan
- Multiplisitas aljabarnya juga bernilai n
- Pangkat tertinggi pada persamaan karakteristik A adalah n
- Pangkat tertinggi pada persamaan karakteristik menunjukkan ukuran matriks
- Matriks persegi A dapat didiagonalkan jika dan hanya jika total multiplisitas geometrinya sama dengan total multiplisitas aljabarnya dan multiplisitas aljabarnya harus bernilai n dengan n ukuran matriks
