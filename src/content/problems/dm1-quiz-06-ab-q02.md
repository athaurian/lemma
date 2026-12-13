---
id: "dm1-quiz-06-ab-q02"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 6 – Soal A dan B (Discrete Mathematics 1)"
paper_slug: "dm1-quiz-06-ab"
question_number: 2
question_label: "A-2"
points: 50
language: "id"
topics:
  - "strong-induction"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "md_01/quizzes/md1_261_quiz_6_soal_a_dan_b_1.pdf (p. 2)"
rubric_files:
  - "md_01/quizzes/md1_261_quiz_6_soal_a_dan_b_1.pdf (pp. 2-3)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Soal A problem 2 (strong induction). The sequence definition and the claim formula are embedded equation images in the source PDF; they were recovered by OCR and cross-checked against the worked solution (basis values a_1 = 1, a_2 = 5 and the recurrence a_{k+1} = a_k + 2a_{k-1})."
  - "The paper prints no academic year or term, so both are Unknown; the archive filename (md1_261) suggests the 2026/2027 academic year but that is not printed on the paper."
---

## Problem

Soal 2 [50 poin]

Diberikan barisan $a_n$ dengan: $a_1 = 1$, $a_2 = 5$, $a_n = a_{n-1} + 2a_{n-2}$ untuk $n \ge 3$

Buktikan dengan induksi kuat bahwa untuk setiap bilangan bulat positif $n$ berlaku:

$$a_n = 2^n + (-1)^n$$

## Hint

Strong induction: assume $P(j)$ for every $1 \le j \le k$ with $k \ge 2$, then expand $a_{k+1} = a_k + 2a_{k-1}$ using the hypothesis for $j = k$ and $j = k-1$. Group the powers of $2$ and the powers of $(-1)$ separately.

## Solution

Let $P(n)$ be the statement $a_n = 2^n + (-1)^n$.

**Base cases.** $P(1)$: $a_1 = 1$ by definition, and $2^1 + (-1)^1 = 2 - 1 = 1$. $P(2)$: $a_2 = 5$ by definition, and $2^2 + (-1)^2 = 4 + 1 = 5$. Both are true.

**Inductive step.** Let $k \ge 2$ and assume $P(j)$ is true for every $1 \le j \le k$, that is, $a_j = 2^j + (-1)^j$. We must show $P(k+1)$: $a_{k+1} = 2^{k+1} + (-1)^{k+1}$.

Since $k+1 \ge 3$, the recurrence yields $a_{k+1} = a_k + 2a_{k-1}$. Applying the inductive hypothesis to $j = k$ and $j = k-1$:
$$
\begin{aligned}
a_{k+1} &= \bigl[2^k + (-1)^k\bigr] + 2\bigl[2^{k-1} + (-1)^{k-1}\bigr] \\
&= \bigl[2^k + 2^k\bigr] + \bigl[(-1)^k + 2(-1)^{k-1}\bigr] \\
&= 2^{k+1} + (-1)^{k-1}\bigl[(-1) + 2\bigr] \\
&= 2^{k+1} + (-1)^{k-1} \\
&= 2^{k+1} + (-1)^{k+1},
\end{aligned}
$$
where the factorization uses $(-1)^k = (-1)(-1)^{k-1}$, and the last line uses $(-1)^{k-1} = (-1)^{k+1}$. This is $P(k+1)$. By strong induction, $P(n)$ is true for every positive integer $n$.

## Rubric Notes

Point weight printed in the source: 50 points. No partial-credit scheme is printed. The paper prints a complete worked example solution (CONTOH SOLUSI) instead of a grading rubric.

Official solution's key lines, verbatim (math in KaTeX):
- $P(n)$: $a_n = 2^n + (-1)^n$
- Basis Step: $P(1)$: $a_1 = 2^1 + (-1)^1$, $1 = 2 + (-1)$, $1 = 1$, P(1) terbukti benar. $P(2)$: $a_2 = 2^2 + (-1)^2$, $5 = 4 + 1$, $5 = 5$, P(2) terbukti benar
- Inductive Step: $P(1) \land P(2) \land \dots \land P(k) \to P(k+1)$ untuk bilangan bulat positif $k \ge 2$, dengan $P(j)$: $a_j = 2^j + (-1)^j$ untuk $1 \le j \le k$
- Final chain: $a_{k+1} = 2^{k+1} + (-1)^{k-1} = 2^{k+1} + (-1)^{k+1}$ karena $(-1)^{k-1} = (-1)^{k+1}$
