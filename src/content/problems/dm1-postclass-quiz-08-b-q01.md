---
id: dm1-postclass-quiz-08-b-q01
course: dm1
academic_year: 2025/2026
term: Odd
assessment_type: quiz
assessment_title: Post-Class Quiz 08 – Soal B (Discrete Mathematics 1)
paper_slug: dm1-postclass-quiz-08-b
question_number: 1
question_label: '1'
points: 50
language: id
topics:
- mathematical-induction
- functions-and-sequences
difficulty: 2
question_format: open
verification: rubric-verified
rubric_typo_suspected: true
source_files:
- md_01/quizzes/postcq_08_b_solusi.pdf (p. 1)
rubric_files:
- md_01/quizzes/postcq_08_b_solusi.pdf (p. 1)
has_diagram: false
has_illegible: false
audit_notes:
- 'Rubric-only unit: no problem sheet is in the archive, so the statement was recovered from the solution PDF, which restates it.'
- Academic year and term inferred from the printed date (Jumat, 7 November 2025).
- The printed summand is (5n-2) under the index i, while the official solution works with the expanded series 3 + 8 + ... + (5n-2), i.e. summand 5i-2. The statement is kept verbatim and flagged rubric_typo_suspected.
duplicate_of: null
also_appeared_in:
- dm1-postclass-quiz-08-a-q01
---

## Problem

1. [50 poin] Buktikan menggunakan induksi matematika bahwa $\sum_{i=1}^{n}(5n - 2) = \frac{n(5n+1)}{2}$ berlaku untuk semua bilangan bulat positif $n$

## Hint

Read the summand as $5i-2$, matching the expanded series $3+8+13+\cdots+(5n-2)$. Verify the base case $n=1$, then assume $P(k)$ and add the next term $5(k+1)-2$ to both sides to derive $P(k+1)$.

## Solution

Interpret the summand as $5i-2$, which matches the expanded series $3+8+13+\cdots+(5n-2)$ used throughout the official solution. The claim is

$$\sum_{i=1}^{n}(5i-2) = \frac{n(5n+1)}{2} \quad \text{for every positive integer } n.$$

**Base case ($n=1$).** The left side is $5(1)-2 = 3$ and the right side is $\frac{1 \cdot 6}{2} = 3$, so $P(1)$ is true.

**Inductive hypothesis.** Assume $P(k)$ is true for an arbitrary $k \in \mathbb{Z}^+$:

$$\sum_{i=1}^{k}(5i-2) = \frac{k(5k+1)}{2}.$$

**Inductive step.** Add the next term $5(k+1)-2 = 5k+3$ to both sides:

$$\sum_{i=1}^{k+1}(5i-2) = \frac{k(5k+1)}{2} + (5k+3) = \frac{5k^2+k+10k+6}{2} = \frac{5k^2+11k+6}{2}.$$

The numerator factors as

$$\frac{5k^2+11k+6}{2} = \frac{(k+1)(5k+6)}{2} = \frac{(k+1)(5(k+1)+1)}{2},$$

which is exactly $P(k+1)$. This proves $P(k) \to P(k+1)$.

**Conclusion.** By the principle of mathematical induction, $\sum_{i=1}^{n}(5i-2) = \frac{n(5n+1)}{2}$ for every positive integer $n$.

## Rubric Notes

Official grading breakdown, verbatim from the solution PDF (math in KaTeX).

### Statement and basis step

- $P(n)$: $3 + 8 + 13 + \cdots + (5n-2) = \frac{n(5n+1)}{2}$ (3 poin)
- Basis step: membuktikan kebenaran pernyataan $P(n)$ untuk elemen terkecil pada domain yaitu $P(1)$ (keterangan bahwa akan buktikan $P(n)$ untuk nilai paling kecil bersifat opsional)
  - $P(1)$: $(5(1)-2) = \frac{1(5(1)+1)}{2}$ (perhitungan basis step: 5 poin)
  - $P(1)$: $3 = 3$
  - maka terbukti $P(1)$ benar (penulisan $P(1)$ terbukti benar: 2 poin)

### Inductive step

- Inductive step: membuktikan pernyataan $P(k) \to P(k+1)$ berlaku untuk sembarang $k \in \mathbb{Z}^+$ (keterangan bahwa akan buktikan $P(k) \to P(k+1)$ bersifat opsional)
- Asumsikan hipotesis induksi $P(k)$ berlaku, $P(k)$: $3 + 8 + 13 + \cdots + (5k-2) = \frac{k(5k+1)}{2}$ untuk sembarang $k \in \mathbb{Z}^+$ (5 poin, apabila ada mahasiswa yg tidak menuliskan domain $k$ nya diberi penalty -2 poin)
- Maka, kita perlu menyelidiki apakah $P(k+1)$: $3 + 8 + 13 + \cdots + (5k-2) + (5(k+1)-2) = \frac{(k+1)(5(k+1)-2)}{2}$ juga berlaku (opsional)
- Mulai dari ruas kiri, $P(k+1)$: $3 + 8 + 13 + \cdots + (5k-2) + (5(k+1)-2)$ (5 poin)

### Algebraic derivation

- $= \frac{k(5k+1)}{2} + (5(k+1)-2)$ (dengan menggunakan asumsi hipotesis induksi) (5 poin)
- $= \frac{k(5k+1)}{2} + (5k+5-2)$
- $= \frac{5k^2+k}{2} + (5k+3)$
- $= \frac{5k^2+k}{2} + \frac{10k+6}{2}$ (20 poin)
- $= \frac{5k^2+11k+6}{2}$
- $= \frac{(k+1)(5k+6)}{2}$
- $= \frac{(k+1)(5(k+1)+1)}{2}$

### Closing

- Maka terbukti bahwa $P(k) \to P(k+1)$ bernilai benar (2 poin)
- Kesimpulannya: $\sum_{i=1}^{n}(5n-2) = \frac{n(5n+1)}{2}$ berlaku untuk bilangan bulat positif $n$ (3 poin)

### Verification Note

The printed summand is $(5n-2)$ while the summation index is $i$. The expanded series $3+8+13+\cdots+(5n-2)$ used throughout the official solution corresponds to $\sum_{i=1}^{n}(5i-2)$, and SymPy confirms $\sum_{i=1}^{n}(5i-2) = \frac{n(5n+1)}{2}$. With the summand literally as printed, $\sum_{i=1}^{n}(5n-2) = 5n^2-2n$, which does not equal $\frac{n(5n+1)}{2}$ for $n \ge 2$. In the inductive step the rubric also prints the $P(k+1)$ target as $\frac{(k+1)(5(k+1)-2)}{2}$, while the derivation ends at the correct $\frac{(k+1)(5(k+1)+1)}{2}$.
