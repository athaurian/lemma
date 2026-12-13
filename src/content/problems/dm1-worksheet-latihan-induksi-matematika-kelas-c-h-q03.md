---
id: "dm1-worksheet-latihan-induksi-matematika-kelas-c-h-q03"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Latihan Induksi Matematika (Worksheet Discrete Mathematics 1)"
paper_slug: "dm1-worksheet-latihan-induksi-matematika-kelas-c-h"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/worksheets/latihan_induksi_matematika_kelas_c_h.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No rubric or answer key exists for this worksheet. The solution is a self-derived induction proof."
  - "The worksheet prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Buktikan bahwa untuk setiap bilangan bulat positif $n$, $4^{n+1} - 4$ habis dibagi 12.

## Hint

Induct on $n$. In the inductive step, rewrite $4^{k+2} - 4$ as $4\left(4^{k+1} - 4\right) + 12$ so you can substitute the inductive hypothesis directly.

## Solution

Let $P(n)$ be the statement $12 \mid 4^{n+1} - 4$, that is, $4^{n+1} - 4$ is divisible by $12$, for a positive integer $n$. Prove $P(n)$ for all $n \ge 1$ by induction.

**Base case ($n = 1$).** $4^{2} - 4 = 16 - 4 = 12$, and $12 \mid 12$, so $P(1)$ is true.

**Inductive step.** Assume $P(k)$ is true for an integer $k \ge 1$, so $4^{k+1} - 4 = 12m$ for some integer $m$. Then
$$4^{k+2} - 4 = 4 \cdot 4^{k+1} - 4 = 4\left(4^{k+1} - 4\right) + 12 = 4 \cdot 12m + 12 = 12(4m + 1),$$
which is divisible by $12$, so $P(k+1)$ is true.

By the principle of mathematical induction, $4^{n+1} - 4$ is divisible by $12$ for every positive integer $n$.

As an independent check, $4^{n+1} - 4 = 4\left(2^n - 1\right)\left(2^n + 1\right)$. Since $2^n$ is not divisible by $3$, one of $2^n - 1$ and $2^n + 1$ is divisible by $3$, so the product is divisible by $4 \cdot 3 = 12$.
