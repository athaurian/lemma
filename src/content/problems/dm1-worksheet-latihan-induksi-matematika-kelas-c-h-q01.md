---
id: "dm1-worksheet-latihan-induksi-matematika-kelas-c-h-q01"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Latihan Induksi Matematika (Worksheet Discrete Mathematics 1)"
paper_slug: "dm1-worksheet-latihan-induksi-matematika-kelas-c-h"
question_number: 1
question_label: "1"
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

Buktikan bahwa $\sum_{i=1}^{n} 3i = \frac{3n(n+1)}{2}$ berlaku untuk bilangan bulat positif $n$.

## Hint

State the claim as $P(n)$ and prove it by induction on $n$. The base case is a one-line computation, and the inductive step adds the single new term $3(k+1)$ to the sum assumed for $k$.

## Solution

Let $P(n)$ be the statement $\sum_{i=1}^{n} 3i = \frac{3n(n+1)}{2}$ for a positive integer $n$. Prove $P(n)$ for all $n \ge 1$ by induction.

**Base case ($n = 1$).** The left side is $3 \cdot 1 = 3$, and the right side is $\frac{3 \cdot 1 \cdot 2}{2} = 3$. Both sides agree, which proves $P(1)$.

**Inductive step.** Assume $P(k)$ is true for an integer $k \ge 1$, that is,
$$\sum_{i=1}^{k} 3i = \frac{3k(k+1)}{2}.$$
Then
$$\sum_{i=1}^{k+1} 3i = \left(\sum_{i=1}^{k} 3i\right) + 3(k+1) = \frac{3k(k+1)}{2} + 3(k+1) = \frac{3(k+1)(k+2)}{2},$$
which is exactly the statement $P(k+1)$.

By the principle of mathematical induction, $P(n)$ is true for every positive integer $n$. As an independent check, the identity is also the standard arithmetic-series formula $\sum_{i=1}^{n} i = \frac{n(n+1)}{2}$ multiplied by $3$.
