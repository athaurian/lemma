---
id: "dm1-quiz-06-ab-q04"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 6 – Soal A dan B (Discrete Mathematics 1)"
paper_slug: "dm1-quiz-06-ab"
question_number: 4
question_label: "B-2"
points: 50
language: "id"
topics:
  - "strong-induction"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "md_01/quizzes/md1_261_quiz_6_soal_a_dan_b_1.pdf (p. 5)"
rubric_files:
  - "md_01/quizzes/md1_261_quiz_6_soal_a_dan_b_1.pdf (pp. 5-6)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Soal B problem 2 (strong induction). The paper is a combined A/B quiz packet with a worked example solution for every problem."
  - "The paper prints no academic year or term, so both are Unknown; the archive filename (md1_261) suggests the 2026/2027 academic year but that is not printed on the paper."
---

## Problem

Soal 2 - 50 poin - Strong Induction

Diberikan barisan $b_n$ dengan: $b_1 = 2$, $b_2 = 10$, $b_n = 2b_{n-1} + 3b_{n-2}$ untuk $n \ge 3$

Buktikan dengan induksi kuat bahwa untuk setiap bilangan bulat positif $n$ berlaku:

$$b_n = 3^n + (-1)^n$$

## Hint

Strong induction: assume $P(j)$ for every $1 \le j \le k$ with $k \ge 2$, then expand $b_{k+1} = 2b_k + 3b_{k-1}$ using the hypothesis for $j = k$ and $j = k-1$. Group the powers of $3$ and the powers of $(-1)$ separately.

## Solution

Let $P(n)$ be the statement $b_n = 3^n + (-1)^n$.

**Base cases.** $P(1)$: $b_1 = 2$ by definition, and $3^1 + (-1)^1 = 3 - 1 = 2$. $P(2)$: $b_2 = 10$ by definition, and $3^2 + (-1)^2 = 9 + 1 = 10$. Both are true.

**Inductive step.** Let $k \ge 2$ and assume $P(j)$ is true for every $1 \le j \le k$, that is, $b_j = 3^j + (-1)^j$. We must show $P(k+1)$: $b_{k+1} = 3^{k+1} + (-1)^{k+1}$.

Since $k+1 \ge 3$, the recurrence yields $b_{k+1} = 2b_k + 3b_{k-1}$. Applying the inductive hypothesis to $j = k$ and $j = k-1$:
$$
\begin{aligned}
b_{k+1} &= 2\bigl[3^k + (-1)^k\bigr] + 3\bigl[3^{k-1} + (-1)^{k-1}\bigr] \\
&= \bigl[2 \cdot 3^k + 2(-1)^k\bigr] + \bigl[3^k + 3(-1)^{k-1}\bigr] \\
&= \bigl(2 \cdot 3^k + 3^k\bigr) + \bigl[2(-1)^k + 3(-1)^{k-1}\bigr] \\
&= 3 \cdot 3^k + \bigl[2(-1)(-1)^{k-1} + 3(-1)^{k-1}\bigr] \\
&= 3^{k+1} + (-2 + 3)(-1)^{k-1} \\
&= 3^{k+1} + (-1)^{k-1} \\
&= 3^{k+1} + (-1)^{k+1},
\end{aligned}
$$
where the factorization uses $(-1)^k = (-1)(-1)^{k-1}$, and the last line uses $(-1)^{k-1} = (-1)^{k+1}$. This is $P(k+1)$. By strong induction, $P(n)$ is true for every positive integer $n$.

## Rubric Notes

Point weight printed in the source: 50 points. No partial-credit scheme is printed. The paper prints a complete worked example solution (SOLUSI) instead of a grading rubric.

Official solution's key lines, verbatim (math in KaTeX):
- $P(n)$: $b_n = 3^n + (-1)^n$
- Basis Step: $P(1)$: $b_1 = 3^1 + (-1)^1$, $2 = 3 + (-1)$, $2 = 2$, P(1) terbukti benar. $P(2)$: $b_2 = 3^2 + (-1)^2$, $10 = 9 + 1$, $10 = 10$, P(2) terbukti benar
- Inductive Step: $P(1) \land P(2) \land \dots \land P(k) \to P(k+1)$ untuk bilangan bulat positif $k \ge 2$, dengan $P(j)$: $b_j = 3^j + (-1)^j$ untuk $1 \le j \le k$
- Final chain: $b_{k+1} = 3^{k+1} + (-1)^{k-1} = 3^{k+1} + (-1)^{k+1}$ karena $(-1)^{k-1} = (-1)^{k+1}$
