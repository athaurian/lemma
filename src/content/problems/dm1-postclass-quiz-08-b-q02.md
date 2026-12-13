---
id: dm1-postclass-quiz-08-b-q02
course: dm1
academic_year: 2025/2026
term: Odd
assessment_type: quiz
assessment_title: Post-Class Quiz 08 – Soal B (Discrete Mathematics 1)
paper_slug: dm1-postclass-quiz-08-b
question_number: 2
question_label: '2'
points: 50
language: id
topics:
- mathematical-induction
difficulty: 2
question_format: open
verification: rubric-verified
source_files:
- md_01/quizzes/postcq_08_b_solusi.pdf (pp. 1-2)
rubric_files:
- md_01/quizzes/postcq_08_b_solusi.pdf (pp. 1-2)
has_diagram: false
has_illegible: false
audit_notes:
- 'Rubric-only unit: no problem sheet is in the archive, so the statement was recovered from the solution PDF, which restates it.'
- Academic year and term inferred from the printed date (Jumat, 7 November 2025).
duplicate_of: null
also_appeared_in:
- dm1-postclass-quiz-08-a-q02
---

## Problem

2. [50 poin] Untuk semua bilangan asli $n \ge 1$, buktikan menggunakan induksi matematika bahwa $n^3 + 8n$ habis dibagi 3

## Hint

Expand $(k+1)^3 + 8(k+1)$ and regroup it as $(k^3 + 8k) + 3(k^2 + k + 3)$. The inductive hypothesis makes the first term divisible by 3, and the second term equals $3(k^2+k+3)$.

## Solution

**Claim.** For every integer $n \ge 1$, the number $n^3+8n$ is divisible by $3$.

**Base case ($n=1$).** $1^3+8 \cdot 1 = 9 = 3 \cdot 3$, so $P(1)$ is true.

**Inductive hypothesis.** Assume $k^3+8k$ is divisible by $3$ for an arbitrary $k \in \mathbb{N}^+$, that is, $k^3+8k = 3m$ with $m \in \mathbb{Z}$.

**Inductive step.** Expand the next case:

$$(k+1)^3+8(k+1) = k^3+3k^2+3k+1+8k+8 = k^3+3k^2+11k+9.$$

Separate the inductive sum $k^3+8k$ from the rest:

$$k^3+3k^2+11k+9 = (k^3+8k) + 3(k^2+k+3) = 3m + 3(k^2+k+3) = 3(m+k^2+k+3).$$

Since $m+k^2+k+3$ is an integer, $(k+1)^3+8(k+1)$ is divisible by $3$, which proves $P(k) \to P(k+1)$.

**Conclusion.** By the principle of mathematical induction, $n^3+8n$ is divisible by $3$ for every positive integer $n$.

## Rubric Notes

Official grading breakdown, verbatim from the solution PDF (math in KaTeX).

### Statement and basis step

- $P(n)$: $n^3 + 8n$ habis dibagi 3 (3 poin)
- Basis step: membuktikan kebenaran pernyataan $P(n)$ untuk elemen terkecil pada domain yaitu $P(1)$ (keterangan bahwa akan buktikan $P(n)$ untuk nilai paling kecil bersifat opsional)
  - $P(1)$: $1^3 + 8 \cdot 1 = 9$ habis dibagi 3 (perhitungan basis step: 5 poin)
  - maka terbukti $P(1)$ benar (penulisan $P(1)$ terbukti benar: 2 poin)

### Inductive step

- Inductive step: membuktikan pernyataan $P(k) \to P(k+1)$ berlaku untuk sembarang $k \in \mathbb{N}^+$ (keterangan bahwa akan buktikan $P(k) \to P(k+1)$ bersifat opsional)
- Asumsikan hipotesis induksi $P(k)$ berlaku, $P(k)$: $k^3 + 8k$ habis dibagi 3 untuk sembarang $k \in \mathbb{N}^+$ (5 poin, apabila ada mahasiswa yg tidak menuliskan domain $k$ nya diberi penalty -2 poin)
- Maka, kita perlu menyelidiki apakah $P(k+1)$ juga berlaku (opsional)
- $P(k+1)$: $(k+1)^3 + 8(k+1)$ (5 poin)

### Algebraic derivation

- $= (k+1)((k+1)^2 + 8)$
- $= (k+1)(k^2 + 2k + 9)$
- $= k^3 + 2k^2 + 9k + k^2 + 2k + 9$ (15 poin)
- $= k^3 + 3k^2 + 11k + 9$
- $= k^3 + 8k + 3k^2 + 3k + 9$
- $= k^3 + 8k + 3(k^2 + k + 3)$ (5 poin)

### Closing

- Berdasarkan asumsi hipotesis induksi, $k^3 + 8k$ jelas habis dibagi 3, dan $3(k^2 + k + 3)$ juga habis dibagi 3 (5 poin)
- Maka berdasarkan hasil tersebut, $P(k+1)$ juga berlaku, sehingga terbukti bahwa $P(k) \to P(k+1)$ bernilai benar (2 poin)
- Kesimpulannya: untuk setiap bilangan asli positif $n$, $n^3 + 8n$ habis dibagi 3 (3 poin)
