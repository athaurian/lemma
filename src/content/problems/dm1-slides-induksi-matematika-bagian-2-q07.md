---
id: "dm1-slides-induksi-matematika-bagian-2-q07"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 1 - Induksi Matematika (Bagian 2)"
paper_slug: "dm1-slides-induksi-matematika-bagian-2"
question_number: 7
question_label: "Latihan 4"
points: null
language: "id"
topics:
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/slides/induksi_matematika_bagian_2.pdf (p. 17)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No rubric or answer key exists for the Latihan exercises. The solution is a self-derived induction proof."
  - "Academic year and term are not printed on the slides."
---

## Problem

Buktikan bahwa $n! < n^n$ untuk $n = \{n > 1, n \in \mathbb{Z}^+\}$

## Hint

The condition $n > 1$ means the induction starts at $n = 2$, where $2! = 2 < 4 = 2^2$. In the inductive step multiply by $k+1$ and use $k^k \le (k+1)^k$.

## Solution

Claim: $n! < n^n$ for every integer $n > 1$.

**Base case ($n = 2$).** $2! = 2$ and $2^2 = 4$, so $2 < 4$ holds.

**Inductive step.** Assume $k! < k^k$ for an integer $k \ge 2$. Then
$$(k+1)! = (k+1) \cdot k! < (k+1) \cdot k^k \le (k+1) \cdot (k+1)^k = (k+1)^{k+1},$$
where $k^k \le (k+1)^k$ holds because $k \ge 0$. This is the statement for $k+1$.

**Conclusion.** By the principle of mathematical induction, $n! < n^n$ for every integer $n > 1$.
