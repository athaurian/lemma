---
id: "dm1-quiz-06-ab-q03"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 6 – Soal A dan B (Discrete Mathematics 1)"
paper_slug: "dm1-quiz-06-ab"
question_number: 3
question_label: "B-1"
points: 50
language: "id"
topics:
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "md_01/quizzes/md1_261_quiz_6_soal_a_dan_b_1.pdf (p. 4)"
rubric_files:
  - "md_01/quizzes/md1_261_quiz_6_soal_a_dan_b_1.pdf (p. 4)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Soal B problem 1 (Weak Induction). The paper is a combined A/B quiz packet with a worked example solution for every problem."
  - "The paper prints no academic year or term, so both are Unknown; the archive filename (md1_261) suggests the 2026/2027 academic year but that is not printed on the paper."
---

## Problem

Soal 1 (50 poin) Weak Induction

Buktikan dengan induksi matematika bahwa untuk setiap bilangan bulat positif $n$ berlaku:

$$1 \cdot 3 + 2 \cdot 4 + 3 \cdot 5 + \cdots + n(n+2) = \frac{n(n+1)(2n+7)}{6}$$

## Hint

Write the claim as $P(n)$. In the inductive step, add the next term $(k+1)(k+3)$ to the hypothesis $P(k)$, combine over the denominator $6$, factor out $k+1$, and show the remaining quadratic equals $(k+2)(2k+9)$.

## Solution

Let $P(n)$ be the statement
$$1 \cdot 3 + 2 \cdot 4 + 3 \cdot 5 + \cdots + n(n+2) = \frac{n(n+1)(2n+7)}{6}.$$

**Base case.** For $n = 1$ the left side is $1 \cdot 3 = 3$ and the right side is $\frac{1 \cdot 2 \cdot 9}{6} = 3$, so $P(1)$ is true.

**Inductive step.** Assume $P(k)$ is true for an arbitrary positive integer $k$:
$$1 \cdot 3 + 2 \cdot 4 + \cdots + k(k+2) = \frac{k(k+1)(2k+7)}{6}.$$
We must show $P(k+1)$, that is,
$$1 \cdot 3 + \cdots + k(k+2) + (k+1)(k+3) = \frac{(k+1)(k+2)(2k+9)}{6}.$$
Using the inductive hypothesis, the left side equals
$$\frac{k(k+1)(2k+7)}{6} + (k+1)(k+3).$$
Write both terms over the common denominator $6$:
$$\frac{k(k+1)(2k+7) + 6(k+1)(k+3)}{6} = \frac{(k+1)\bigl[k(2k+7) + 6(k+3)\bigr]}{6}.$$
Expand the bracket, $2k^2 + 7k + 6k + 18 = 2k^2 + 13k + 18$, and factor it, $2k^2 + 13k + 18 = (2k+9)(k+2)$:
$$\frac{(k+1)(2k+9)(k+2)}{6} = \frac{(k+1)(k+2)(2k+9)}{6}.$$
This is exactly $P(k+1)$. By the principle of mathematical induction, $P(n)$ is true for every positive integer $n$.

## Rubric Notes

Point weight printed in the source: 50 points. No partial-credit scheme is printed. The paper prints a complete worked example solution (SOLUSI) instead of a grading rubric.

Official solution's final results, verbatim (math in KaTeX):
- $P(n)$: $1 \cdot 3 + 2 \cdot 4 + 3 \cdot 5 + \dots + n(n+2) = \frac{n(n+1)(2n+7)}{6}$
- Basis Step: $P(1)$: $1 \cdot 3 = \frac{1(2)(9)}{6}$, $3 = 3$, P(1) terbukti benar
- Kesimpulan: P(n) terbukti. Untuk setiap bilangan bulat positif n berlaku: $1 \cdot 3 + 2 \cdot 4 + 3 \cdot 5 + \cdots + n(n+2) = \frac{n(n+1)(2n+7)}{6}$
