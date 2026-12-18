---
id: "dm1-slides-induksi-matematika-bagian-2-q03"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 1 - Induksi Matematika (Bagian 2)"
paper_slug: "dm1-slides-induksi-matematika-bagian-2"
question_number: 3
question_label: "Soal 3"
points: null
language: "id"
topics:
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "md_01/slides/induksi_matematika_bagian_2.pdf (p. 13-16)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints an official worked solution for this example (pages 14-16), so the entry is tagged rubric-verified. No separate rubric document and no point weights exist."
  - "Academic year and term are not printed on the slides."
---

## Problem

Gunakan induksi matematika untuk membuktikan bahwa $n < 2^n$ berlaku untuk semua bilangan bulat positif $n$

## Hint

The base case $n = 1$ reads $1 < 2$. In the inductive step use $k+1 < 2^k + 1$ from the hypothesis, then $2^k + 1 < 2^k + 2^k$ because $1 < 2^k$ for $k \ge 1$.

## Solution

Let $P(n)$ be the statement $n < 2^n$ for a positive integer $n$. Prove $P(n)$ for all $n \ge 1$ by induction on $n$.

**Base case ($n = 1$).** $1 < 2^1 = 2$, so $P(1)$ holds.

**Inductive step.** Assume $P(k)$ holds for some integer $k \ge 1$, that is, $k < 2^k$. Then
$$k + 1 < 2^k + 1 < 2^k + 2^k = 2 \cdot 2^k = 2^{k+1},$$
where $2^k + 1 < 2^k + 2^k$ holds because $1 < 2^k$ for $k \ge 1$. This establishes $k+1 < 2^{k+1}$, which is the statement $P(k+1)$.

**Conclusion.** By the principle of mathematical induction, $P(n)$ is true for every positive integer $n$.

## Rubric Notes

No rubric document or point weights exist. The slide deck prints the official worked solution on pages 14-16 in Indonesian. For the basis step it shows $P(1)$, that is $1 < 2^1$ and $1 < 2$, marked "TERBUKTI $P(1)$ benar". For the inductive step it assumes $k < 2^k$ for a positive integer $k$ and derives $k+1 < 2^k+1 < 2^k+2^k = 2 \cdot 2^k = 2^{k+1}$, marked "TERBUKTI $P(k) \to P(k+1)$ berlaku". The conclusion states that $P(n)$ holds for every positive integer $n$.
