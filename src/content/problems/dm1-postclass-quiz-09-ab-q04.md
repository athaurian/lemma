---
id: dm1-postclass-quiz-09-ab-q04
course: dm1
academic_year: 2025/2026
term: Odd
assessment_type: quiz
assessment_title: Post-Class Quiz 09 – Soal B (Discrete Mathematics 1)
paper_slug: dm1-postclass-quiz-09-b
question_number: 3
question_label: B-3
points: 50
language: id
topics:
- strong-induction
- functions-and-sequences
difficulty: 2
question_format: open
verification: rubric-verified
source_files:
- md_01/quizzes/postcq_09_ab_solusi.pdf (p. 3)
rubric_files:
- md_01/quizzes/postcq_09_ab_solusi.pdf (p. 4)
has_diagram: false
has_illegible: false
audit_notes:
- 'Rubric-only unit: the statement was recovered from the solution PDF, which restates it. No separate problem sheet exists in the archive.'
- Academic year and term inferred from the printed date (Jumat, 14 November 2025).
- Soal B numbers its two problems 1 and 3, so the second entry keeps the original label B-3.
duplicate_of: null
also_appeared_in:
- dm1-postclass-quiz-09-ab-q02
---

## Problem

3. [50 poin] Menggunakan strong induction, buktikan bahwa barisan $a_n = 2a_{n-1} - a_{n-2} + 2$ dengan nilai $a_1 = 2$, $a_2 = 5$, $n \ge 3$ dapat dinyatakan sebagai $a_n = n^2 + 1$ untuk semua bilangan positif $n$.

## Hint

Use strong induction with base cases $n = 1, 2$. In the inductive step the recurrence expresses $a_{k+1}$ through $a_k$ and $a_{k-1}$, both covered by the hypothesis, so substitute $a_k = k^2 + 1$ and $a_{k-1} = (k-1)^2 + 1$ and simplify to $(k+1)^2 + 1$.

## Solution

Let $P(n)$ be the statement $a_n = n^2 + 1$ for $n \in \mathbb{Z}^+$, where $a_n = 2a_{n-1} - a_{n-2} + 2$ with $a_1 = 2$ and $a_2 = 5$.

**Base cases.** $P(1)$: $a_1 = 2 = 1^2 + 1$. $P(2)$: $a_2 = 5 = 2^2 + 1$.

**Inductive step.** Let $k \ge 2$ and assume $P(j)$ holds for every $1 \le j \le k$, that is $a_j = j^2 + 1$. We prove $P(k+1)$. Since $k+1 \ge 3$, the recurrence applies, and
$$a_{k+1} = 2a_k - a_{k-1} + 2 = 2(k^2 + 1) - \bigl((k-1)^2 + 1\bigr) + 2$$
$$= 2k^2 + 2 - (k^2 - 2k + 1) - 1 + 2 = k^2 + 2k + 2 = (k^2 + 2k + 1) + 1 = (k+1)^2 + 1.$$
Hence $P(k+1)$ holds.

**Conclusion.** By strong induction, $a_n = n^2 + 1$ for every positive integer $n$.

## Rubric Notes

Point weight printed in the source: 50 points. No partial-credit scheme is printed. The file provides the official worked solution.

Official solution, verbatim (math in KaTeX):
- Misalkan $P(n)$: $a_n = n^2 + 1$, untuk $n \in \mathbb{Z}^+$, dengan $a_n = 2a_{n-1} - a_{n-2} + 2$ dengan $a_1 = 2$, $a_2 = 5$
- Langkah basis: $P(1)$: $a_1 = 2 = 1^2 + 1 = 2$, $P(2)$: $a_2 = 5 = 2^2 + 1 = 5$
- Langkah induktif: asumsikan $P(j)$ (yaitu $a_j = j^2 + 1$) benar untuk $1 \le j \le k$, dan $k \ge 2$
- Akan dibuktikan bahwa $P(k+1)$: $a_{k+1} = (k+1)^2 + 1$ juga benar
- $a_{k+1} = 2a_k - a_{k-1} + 2 = 2(k^2 + 1) - ((k-1)^2 + 1) + 2 = \cdots = (k+1)^2 + 1$
- Official restriction (verbatim): [tidak boleh menjadikan $P(k)$ atau $P(k+1)$ menjadi operand]

The source prints semicolons where these quotes show commas.
