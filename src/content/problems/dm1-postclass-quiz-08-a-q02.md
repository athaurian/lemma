---
id: dm1-postclass-quiz-08-a-q02
course: dm1
academic_year: 2025/2026
term: Odd
assessment_type: quiz
assessment_title: Post-Class Quiz 08 – Soal A (Discrete Mathematics 1)
paper_slug: dm1-postclass-quiz-08-a
question_number: 2
question_label: '2'
points: 50
language: id
topics:
- mathematical-induction
- proof-methods
difficulty: 2
question_format: open
verification: rubric-verified
source_files:
- md_01/quizzes/postcq_08_a_solusi.pdf (p. 1)
rubric_files:
- md_01/quizzes/postcq_08_a_solusi.pdf (pp. 1-2)
has_diagram: false
has_illegible: false
audit_notes:
- 'Rubric-only unit: no problem sheet exists in the archive. The statement was recovered from the solution PDF, which restates it at the start of the problem.'
- Academic year and term inferred from the printed date (Jumat, 7 November 2025).
duplicate_of: dm1-postclass-quiz-08-b-q02
also_appeared_in:
- dm1-postclass-quiz-08-b-q02
---

## Problem

2. [50 poin] Untuk semua bilangan asli $n \ge 1$, buktikan menggunakan induksi matematika bahwa $n^3 + 5n$ habis dibagi 3.

## Hint

Set up $P(n)$ as the claim that $n^3+5n$ is divisible by 3. The base case is direct arithmetic. In the inductive step, expand $(k+1)^3+5(k+1)$ and regroup it as $(k^3+5k)+3(k^2+k+2)$, then apply the hypothesis to the first part.

## Solution

**Claim.** For every integer $n \ge 1$, the number $n^3+5n$ is divisible by 3.

**Base case.** For $n = 1$, the value is $1^3 + 5 \cdot 1 = 6 = 2 \cdot 3$, so $P(1)$ is true.

**Inductive hypothesis.** Assume $P(k)$ is true for an arbitrary $k \in \mathbb{N}^{+}$, that is, $k^3+5k = 3m$ for an integer $m$.

**Inductive step.** We expand $P(k+1)$ and show that the result is divisible by 3:
$$
\begin{aligned}
(k+1)^3 + 5(k+1) &= (k+1)((k+1)^2+5) \\
&= (k+1)(k^2+2k+6) \\
&= k^3+3k^2+8k+6 \\
&= (k^3+5k) + 3(k^2+k+2) \\
&= 3m + 3(k^2+k+2) \\
&= 3\bigl(m+k^2+k+2\bigr).
\end{aligned}
$$
The last expression is 3 times an integer, so $P(k+1)$ is true.

**Conclusion.** By the principle of mathematical induction, $n^3+5n$ is divisible by 3 for every integer $n \ge 1$.

## Rubric Notes

Official rubric (verbatim, math in KaTeX), total 50 points.

### Statement and basis step

- $P(n)$: $n^3+5n$ habis dibagi 3 (3 poin)
- Basis step: membuktikan kebenaran pernyataan $P(n)$ untuk elemen terkecil pada domain yaitu $P(1)$ (keterangan bahwa akan buktikan $P(n)$ untuk nilai paling kecil bersifat opsional)
  - $P(1)$: $1^3 + 5 \cdot 1 = 6$ habis dibagi 3 (perhitungan basis step: 5 poin)
  - maka terbukti $P(1)$ benar (penulisan $P(1)$ terbukti benar: 2 poin)

### Inductive step

- Inductive step: membuktikan pernyataan $P(k) \to P(k+1)$ berlaku untuk sembarang $k \in \mathbb{N}^{+}$ (keterangan bahwa akan buktikan $P(k) \to P(k+1)$ bersifat opsional)
- Asumsikan hipotesis induksi $P(k)$ berlaku, $P(k)$: $k^3+5k$ habis dibagi 3 untuk sembarang $k \in \mathbb{N}^{+}$ (5 poin, apabila ada mahasiswa yg tidak menuliskan domain k nya diberi penalty -2 poin)
- Maka, kita perlu menyelidiki apakah $P(k+1)$ juga berlaku (opsional)
- $P(k+1)$: $(k+1)^3 + 5(k+1)$ (5 poin)
- $= (k+1)((k+1)^2 + 5)$
- $= (k+1)(k^2+2k+6)$
- $= k^3+2k^2+6k+k^2+2k+6$ (15 poin)
- $= k^3+3k^2+8k+6$
- $= k^3+5k+3k^2+3k+6$
- $= k^3+5k+3(k^2+k+2)$ (5 poin)

### Conclusion

- Berdasarkan asumsi hipotesis induksi, $k^3+5k$ jelas habis dibagi 3, dan $3(k^2+k+2)$ juga habis dibagi 3 (5 poin)
- Maka berdasarkan hasil tersebut, $P(k+1)$ juga berlaku, sehingga terbukti bahwa $P(k) \to P(k+1)$ bernilai benar (2 poin)
- Kesimpulannya: untuk setiap bilangan asli positif $n$, $n^3+5n$ habis dibagi 3 (3 poin)

The rubric's algebra was re-checked with SymPy, which confirms $(k+1)^3+5(k+1)-(k^3+5k) = 3(k^2+k+2)$ and that $n^3+5n$ is divisible by 3 for $n = 1, \dots, 7$.
