---
id: "dm1-preclass-quiz-09-q02"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 9 (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-09"
question_number: 2
question_label: "2"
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

Buktikan bahwa $3 + 7 + 11 + \cdots + (4n - 1) = 2n^2 + n$ berlaku untuk bilangan bulat positif $n$.

Note: pada opsi jawaban, notasi a^b=$a^b$

## Hint

Write the claim as $P(n)$. In the inductive step, add the next term $(4(k+1)-1)$ to the hypothesis $P(k)$, then simplify the result to $2(k+1)^2 + (k+1)$.

## Solution

Let $P(n)$ be the statement
$$3 + 7 + 11 + \cdots + (4n - 1) = 2n^2 + n$$
for a positive integer $n$. The left side is $\sum_{i=1}^{n}(4i-1)$.

**Base case ($n = 1$).** The left side is $4(1)-1 = 3$, and the right side is $2(1)^2+1 = 3$. Both sides agree, so $P(1)$ is true.

**Inductive step.** Assume $P(k)$ is true for an arbitrary integer $k \ge 1$, that is,
$$3 + 7 + 11 + \cdots + (4k - 1) = 2k^2 + k.$$
Then
$$
\begin{gathered}
3 + 7 + \cdots + (4k-1) + (4(k+1)-1) \\
= (2k^2+k) + (4k+3) \\
= 2k^2 + 5k + 3 \\
= (2k+3)(k+1) \\
= (k+1)(2(k+1)+1) \\
= 2(k+1)^2 + (k+1),
\end{gathered}
$$
which is exactly $P(k+1)$. By the principle of mathematical induction, $P(n)$ is true for every positive integer $n$.

As an independent check, SymPy simplifies $\sum_{i=1}^{n}(4i-1)$ to $n(2n+1) = 2n^2+n$.

## Rubric Notes

Point weight printed in the source: 30 points.

Official completed answer (verbatim from the quiz answer key, math in KaTeX):

> Definisikan $P(n): 3 + 7 + 11 + \cdots + (4n - 1) = 2n^2 + n$.
>
> Basis Step. Buktikan kebenaran pernyataan $P(n)$ untuk elemen terkecil pada domain yaitu pernyataan $P(1)$.
>
> $P(1): 4(1) - 1 = 2(1)^2 + 1$
>
> $3 = 3$
>
> Maka terbukti $P(1)$ benar.
>
> Inductive Step. Pada tahap ini kita membuktikan bahwa pernyataan $P(k) \to P(k+1)$ berlaku untuk sembarang $k \in \mathbb{Z}^+$.
>
> Asumsikan hipotesis induksi: $P(k)$ berlaku, yaitu $P(k): 3 + 7 + 11 + \cdots + (4k - 1) = 2k^2 + k$.
>
> Perlu diselidiki apakah $P(k+1): 3 + 7 + 11 + \cdots + (4k - 1) + (4(k + 1) - 1) = 2(k + 1)^2 + (k + 1)$ juga berlaku.
>
> Mulai dari ruas kiri, $P(k+1)$:
>
> $$3 + 7 + 11 + \cdots + (4k - 1) + (4(k + 1) - 1) = (2k^2 + k) + (4(k + 1) - 1)$$
>
> (dengan menggunakan asumsi hipotesis induksi)
>
> $$= 2k^2 + k + 4k + 4 - 1 = 2k^2 + 5k + 3 = (2k + 3)(k + 1) = (k + 1)(2(k + 1) + 1) = 2(k+1)^2 + (k+1)$$
>
> Maka terbukti bahwa $P(k) \to P(k+1)$ bernilai benar untuk semua bilangan bulat positif $k$.
>
> Kesimpulannya: $P(n): 3 + 7 + 11 + \cdots + (4n - 1) = 2n^2 + n$ berlaku untuk semua bilangan bulat positif $n$.

The algebraic identity in the inductive step and the closed form of the sum were both re-checked with SymPy.
