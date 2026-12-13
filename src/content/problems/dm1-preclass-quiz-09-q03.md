---
id: "dm1-preclass-quiz-09-q03"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 9 (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-09"
question_number: 3
question_label: "3"
points: 30
language: "id"
topics:
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "md_01/quizzes/preclass_quiz_9.md"
rubric_files:
  - "md_01/quizzes/preclass_quiz_9.md"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle drag-and-drop proof question (ddwtos) with a blank answer template. The statement is transcribed verbatim and the official completed answer is kept in Rubric Notes."
  - "Academic year and term inferred from the printed quiz dates (30 October 2026 to 2 November 2026)."
---

## Problem

Soal:

Buktikan bahwa $2^n \ge 2n+1$ untuk $n \ge 3$.

Note: pada opsi jawaban, notasi a^b=$a^b$

## Hint

The base case is $n = 3$. In the inductive step, bound $2 \cdot 2^k$ below by $2(2k+1)$ using the hypothesis, then show $2(2k+1) \ge 2(k+1)+1$.

## Solution

Let $P(n)$ be the statement $2^n \ge 2n+1$ for an integer $n \ge 3$.

**Base case ($n = 3$).** The left side is $2^3 = 8$ and the right side is $2(3)+1 = 7$, so $8 \ge 7$ and $P(3)$ is true.

**Inductive step.** Assume $P(k)$ is true for an arbitrary $k \ge 3$, that is,
$$2^k \ge 2k+1.$$
Then
$$
\begin{gathered}
2^{k+1} = 2 \cdot 2^k \ge 2(2k+1) = 4k+2, \\
4k+2 - (2k+3) = 2k-1 > 0 \quad\text{for } k \ge 3, \\
\text{so } 4k+2 \ge 2k+3 = 2(k+1)+1.
\end{gathered}
$$
$2^{k+1} \ge 2(k+1)+1$, which is exactly $P(k+1)$. By the principle of mathematical induction, $P(n)$ is true for every $n \ge 3$.

The inequality was also checked numerically for $3 \le n < 500$.

## Rubric Notes

Point weight printed in the source: 30 points.

Official completed answer (verbatim from the quiz answer key, math in KaTeX):

> Definisikan $P(n): 2^n \ge 2n + 1$.
>
> Basis Step. Buktikan kebenaran pernyataan $P(n)$ untuk elemen terkecil pada domain yaitu pernyataan $P(3)$.
>
> $P(3): 2^3 \ge 2(3) + 1$
>
> $8 \ge 7$
>
> Maka terbukti $P(3)$ benar.
>
> Inductive Step. Pada tahap ini kita membuktikan bahwa pernyataan $P(k) \to P(k+1)$ berlaku untuk sembarang $k \ge 3$.
>
> Asumsikan hipotesis induktif: $P(k)$ berlaku, yaitu $2^k \ge 2k + 1$.
>
> Perlu diselidiki apakah $P(k+1): 2^{k+1} \ge 2(k + 1) + 1$ juga berlaku.
>
> Mulai dari ruas kiri, $P(k+1)$: $2^{k+1} = 2 \cdot 2^k \ge 2(2k + 1)$ (dengan menggunakan asumsi hipotesis induksi).
>
> Karena $2(2k + 1) = (2k + 1) + (2k + 1) \ge (2k + 1) + 2 = 2(k + 1) + 1$ untuk $k \ge 3$, maka $P(k+1)$ berlaku $2^{k+1} \ge 2(k+1) + 1$.
>
> Maka terbukti bahwa $P(k) \to P(k+1)$ bernilai benar untuk semua $k \ge 3$.
>
> Kesimpulannya: $P(n): 2^n \ge 2n + 1$ berlaku untuk semua $n \ge 3$.
