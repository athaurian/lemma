---
id: dm1-postclass-quiz-08-a-q01
course: dm1
academic_year: 2025/2026
term: Odd
assessment_type: quiz
assessment_title: Post-Class Quiz 08 – Soal A (Discrete Mathematics 1)
paper_slug: dm1-postclass-quiz-08-a
question_number: 1
question_label: '1'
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
- md_01/quizzes/postcq_08_a_solusi.pdf (p. 1)
has_diagram: false
has_illegible: false
audit_notes:
- 'Rubric-only unit: no problem sheet exists in the archive. The statement was recovered from the solution PDF, which restates it at the start of the problem.'
- Academic year and term inferred from the printed date (Jumat, 7 November 2025).
- The printed summand is (3n-1) even though the sum index is i. The rubric works with the sequence 2+5+8+...+(3n-1), whose terms are (3i-1). The statement is kept verbatim.
duplicate_of: dm1-postclass-quiz-08-b-q01
also_appeared_in:
- dm1-postclass-quiz-08-b-q01
---

## Problem

1. [50 poin] Buktikan menggunakan induksi matematika bahwa $\sum_{i=1}^{n}(3n - 1) = \frac{n(3n+1)}{2}$ berlaku untuk semua bilangan bulat positif $n$.

## Hint

Write the sum as $2 + 5 + 8 + \cdots + (3n-1)$ and prove the closed form by induction. In the inductive step, replace the first $k$ terms with the hypothesis, then write the remaining term over the same denominator and factor.

## Solution

**Claim.** For every positive integer $n$,
$$
2 + 5 + 8 + \cdots + (3n-1) = \frac{n(3n+1)}{2}.
$$

**Base case.** For $n = 1$ the left side is $3(1)-1 = 2$ and the right side is $\frac{1(3 \cdot 1+1)}{2} = \frac{4}{2} = 2$. $P(1)$ is true.

**Inductive hypothesis.** Assume that for an arbitrary $k \in \mathbb{Z}^{+}$,
$$
P(k): \quad 2 + 5 + 8 + \cdots + (3k-1) = \frac{k(3k+1)}{2}.
$$

**Inductive step.** We want to show $P(k+1)$:
$$
2 + 5 + 8 + \cdots + (3k-1) + (3(k+1)-1) = \frac{(k+1)(3(k+1)+1)}{2}.
$$

Starting from the left side and using the hypothesis,
$$
\begin{aligned}
2 + 5 + \cdots + (3k-1) + (3(k+1)-1)
&= \frac{k(3k+1)}{2} + (3k+2) \\
&= \frac{3k^2+k}{2} + \frac{6k+4}{2} \\
&= \frac{3k^2+7k+4}{2} \\
&= \frac{(k+1)(3k+4)}{2} \\
&= \frac{(k+1)(3(k+1)+1)}{2}.
\end{aligned}
$$
This is exactly $P(k+1)$, so $P(k) \to P(k+1)$ is true.

**Conclusion.** By the principle of mathematical induction, $P(n)$ is true for every positive integer $n$.

## Rubric Notes

Official rubric (verbatim, math in KaTeX), total 50 points:

### Statement

$P(n)$: $2 + 5 + 8 + \cdots + (3n-1) = \frac{n(3n+1)}{2}$ (3 poin)

### Basis step

- Basis step: membuktikan kebenaran pernyataan $P(n)$ untuk elemen terkecil pada domain yaitu $P(1)$ (keterangan bahwa akan buktikan $P(n)$ untuk nilai paling kecil bersifat opsional)
  - $P(1)$: $(3(1)-1) = \frac{1(3(1)+1)}{2}$ (perhitungan basis step: 5 poin)
  - $P(1)$: $2 = 2$
  - maka terbukti $P(1)$ benar (penulisan $P(1)$ terbukti benar: 2 poin)

### Inductive step

- Inductive step: membuktikan pernyataan $P(k) \to P(k+1)$ berlaku untuk sembarang $k \in \mathbb{Z}^{+}$ (keterangan bahwa akan buktikan $P(k) \to P(k+1)$ bersifat opsional)
- Asumsikan hipotesis induksi $P(k)$ berlaku, $P(k)$: $2 + 5 + 8 + \cdots + (3k-1) = \frac{k(3k+1)}{2}$ untuk sembarang $k \in \mathbb{Z}^{+}$ (5 poin, apabila ada mahasiswa yg tidak menuliskan domain k nya diberi penalty -2 poin)
- Maka, kita perlu menyelidiki apakah $P(k+1)$: $2 + 5 + 8 + \cdots + (3k-1) + (3(k+1)-1) = \frac{(k+1)(3(k+1)+1)}{2}$ juga berlaku (opsional)
- Mulai dari ruas kiri, $P(k+1)$: $2 + 5 + 8 + \cdots + (3k-1) + (3(k+1)-1)$ (5 poin)
- $= \frac{k(3k+1)}{2} + (3(k+1)-1)$ (dengan menggunakan asumsi hipotesis induksi) (5 poin)

### Algebraic manipulation

- $= \frac{k(3k+1)}{2} + (3k+3-1)$
- $= \frac{3k^2+k}{2} + (3k+2)$
- $= \frac{3k^2+k}{2} + \frac{6k+4}{2}$
- $= \frac{3k^2+7k+4}{2}$ (20 poin)
- $= \frac{(k+1)(3k+4)}{2}$
- $= \frac{(k+1)(3(k+1)+1)}{2}$

### Conclusion

- Maka terbukti bahwa $P(k) \to P(k+1)$ bernilai benar (2 poin)
- Kesimpulannya: $P(n)$: $\sum_{i=1}^{n}(3n-1) = \frac{n(3n+1)}{2}$ berlaku untuk bilangan bulat positif $n$ (3 poin)

[Verification Note] The printed summand $(3n-1)$ uses $n$ although the sum runs over $i$. The rubric itself expands the sum as $2+5+8+\cdots+(3n-1)$, that is, the terms are $3i-1$, and $\sum_{i=1}^{n}(3i-1) = \frac{n(3n+1)}{2}$ was confirmed with SymPy.
