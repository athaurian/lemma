---
id: "dm1-preclass-quiz-09-q04"
course: "dm1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 9 (Discrete Mathematics 1)"
paper_slug: "dm1-preclass-quiz-09"
question_number: 4
question_label: "4"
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
  - "The attempt was graded 27/30 (partially correct), but the quiz answer key prints a complete correct solution, which is the one reproduced here."
  - "Academic year and term inferred from the printed quiz dates (30 October 2026 to 2 November 2026)."
---

## Problem

Soal

Buktikan bahwa untuk setiap bilangan bulat positif $n$, $3^{2n} - 1$ habis dibagi $8$.

Note: pada opsi jawaban, notasi a^b=$a^b$

## Hint

In the inductive step, write $3^{2(k+1)} - 1$ as $9 \cdot 3^{2k} - 1$ and split $9 = 8 + 1$ to expose a term divisible by $8$ plus the hypothesis $3^{2k} - 1$.

## Solution

Let $P(n)$ be the statement that $8$ divides $3^{2n} - 1$ for a positive integer $n$.

**Base case ($n = 1$).** $3^{2(1)} - 1 = 9 - 1 = 8$, and $8$ divides $8$, so $P(1)$ is true.

**Inductive step.** Assume $P(k)$ is true for an arbitrary $k \ge 1$, that is, $8 \mid 3^{2k} - 1$. Then
$$
\begin{gathered}
3^{2(k+1)} - 1 = 3^{2k+2} - 1 = 9 \cdot 3^{2k} - 1 \\
= (8+1) \cdot 3^{2k} - 1 = 8 \cdot 3^{2k} + (3^{2k} - 1).
\end{gathered}
$$
The term $8 \cdot 3^{2k}$ is divisible by $8$, and $3^{2k} - 1$ is divisible by $8$ by the inductive hypothesis. Their sum $3^{2(k+1)} - 1$ is divisible by $8$, which is exactly $P(k+1)$. By the principle of mathematical induction, $8$ divides $3^{2n} - 1$ for every positive integer $n$.

As an independent check, $3^{2n} - 1 = (3^n - 1)(3^n + 1)$ is the product of two consecutive even numbers, one of which is divisible by $4$, so the product is divisible by $8$. Divisibility was also checked numerically for $1 \le n < 500$.

## Rubric Notes

Point weight printed in the source: 30 points.

Official completed answer (verbatim from the quiz answer key, math in KaTeX):

> Definisikan $P(n): 3^{2n} - 1$ habis dibagi $8$.
>
> Basis Step. Buktikan kebenaran pernyataan $P(n)$ berlaku untuk elemen terkecil pada domain yaitu pernyataan $P(1)$.
>
> $P(1): 3^{2(1)} - 1 = 8$ habis dibagi $8$
>
> Maka terbukti $P(1)$ benar.
>
> Inductive Step. Pada tahap ini kita membuktikan bahwa pernyataan $P(k) \to P(k+1)$ berlaku untuk sembarang $k \in \mathbb{Z}^+$.
>
> Asumsikan hipotesis induksi: $P(k)$ berlaku, yaitu $3^{2k} - 1$ habis dibagi $8$.
>
> Perlu diselidiki apakah $P(k+1): 3^{2(k+1)} - 1$ juga berlaku.
>
> $$3^{2(k+1)} - 1 = 3^{2k+2} - 1 = 3^{2k} \cdot 3^2 - 1 = 9 \cdot 3^{2k} - 1 = (8 + 1) \cdot 3^{2k} - 1 = 8 \cdot 3^{2k} + 3^{2k} - 1 = 8 \cdot 3^{2k} + (3^{2k} - 1)$$
>
> Karena $8 \cdot 3^{2k}$ habis dibagi $8$, dan berdasarkan asumsi hipotesis induksi, $3^{2k} - 1$ jelas habis dibagi $8$.
>
> Dari hasil ini terlihat bahwa $P(k+1)$ berlaku, sehingga terbukti bahwa $P(k) \to P(k+1)$ bernilai benar untuk semua bilangan bulat positif $k$.
>
> Kesimpulannya: Untuk setiap bilangan bulat positif $n$, $3^{2n} - 1$ habis dibagi $8$.
