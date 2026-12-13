---
id: "dm1-quiz-06-ab-q01"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 6 – Soal A dan B (Discrete Mathematics 1)"
paper_slug: "dm1-quiz-06-ab"
question_number: 1
question_label: "A-1"
points: 50
language: "id"
topics:
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "md_01/quizzes/md1_261_quiz_6_soal_a_dan_b_1.pdf (p. 1)"
rubric_files:
  - "md_01/quizzes/md1_261_quiz_6_soal_a_dan_b_1.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Soal A problem 1. The paper is a combined A/B quiz packet with a worked example solution (CONTOH SOLUSI) for every problem."
  - "The paper prints no academic year or term, so both are Unknown; the archive filename (md1_261) suggests the 2026/2027 academic year but that is not printed on the paper."
---

## Problem

Soal 1 (50 poin)

Buktikan dengan induksi matematika bahwa untuk setiap bilangan bulat positif $n$ berlaku:

$$1^2 + 3^2 + 5^2 + \cdots + (2n-1)^2 = \frac{n(2n-1)(2n+1)}{3}$$

## Hint

Write the claim as $P(n)$. In the inductive step, add the next odd square $(2k+1)^2$ to the hypothesis $P(k)$, factor out $2k+1$, and show the result equals $\frac{(k+1)(2k+1)(2k+3)}{3}$.

## Solution

Let $P(n)$ be the statement
$$1^2 + 3^2 + 5^2 + \cdots + (2n-1)^2 = \frac{n(2n-1)(2n+1)}{3}.$$

**Base case.** For $n = 1$ the left side is $1^2 = 1$ and the right side is $\frac{1 \cdot 1 \cdot 3}{3} = 1$, so $P(1)$ is true.

**Inductive step.** Assume $P(k)$ is true for an arbitrary positive integer $k$:
$$1^2 + 3^2 + \cdots + (2k-1)^2 = \frac{k(2k-1)(2k+1)}{3}.$$
We must show $P(k+1)$, that is,
$$1^2 + 3^2 + \cdots + (2k-1)^2 + (2k+1)^2 = \frac{(k+1)(2k+1)(2k+3)}{3}.$$
Using the inductive hypothesis, the left side equals
$$\frac{k(2k-1)(2k+1)}{3} + (2k+1)^2.$$
Write both terms over the common denominator $3$:
$$\frac{k(2k-1)(2k+1) + 3(2k+1)^2}{3} = \frac{(2k+1)\bigl[k(2k-1) + 3(2k+1)\bigr]}{3}.$$
Simplify the bracket, $2k^2 - k + 6k + 3 = 2k^2 + 5k + 3 = (2k+3)(k+1)$:
$$\frac{(2k+1)(2k+3)(k+1)}{3} = \frac{(k+1)(2k+1)(2k+3)}{3}.$$
This is exactly $P(k+1)$. By the principle of mathematical induction, $P(n)$ is true for every positive integer $n$.

## Rubric Notes

Point weight printed in the source: 50 points. No partial-credit scheme is printed. The paper prints a complete worked example solution (CONTOH SOLUSI) instead of a grading rubric.

Official solution's final results, verbatim (math in KaTeX):
- $P(n)$: $1^2 + 3^2 + 5^2 + \dots + (2n-1)^2 = \frac{n(2n-1)(2n+1)}{3}$
- Basis Step: $P(1)$: $1^2 = \frac{1(1)(3)}{3}$, $1 = 1$, P(1) terbukti benar
- Kesimpulan: P(n) terbukti. Untuk setiap bilangan bulat positif n berlaku: $1^2 + 3^2 + 5^2 + \dots + (2n-1)^2 = \frac{n(2n-1)(2n+1)}{3}$
