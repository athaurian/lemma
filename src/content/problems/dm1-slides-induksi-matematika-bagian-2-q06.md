---
id: "dm1-slides-induksi-matematika-bagian-2-q06"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 1 - Induksi Matematika (Bagian 2)"
paper_slug: "dm1-slides-induksi-matematika-bagian-2"
question_number: 6
question_label: "Latihan 3"
points: null
language: "id"
topics:
  - "mathematical-induction"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-slides-induksi-matematika-bagian-2-q06.py"
source_files:
  - "md_01/slides/induksi_matematika_bagian_2.pdf (p. 17)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No rubric or answer key exists for the Latihan exercises. The base case, the inductive-step decomposition, and numerical values are checked in pipeline/verify/dm1-slides-induksi-matematika-bagian-2-q06.py."
  - "Academic year and term are not printed on the slides."
---

## Problem

Buktikan bahwa $4^{n+1} + 5^{2n-1}$ habis dibagi 21 untuk semua $n$ bilangan bulat positif

## Hint

The base case $n = 1$ is $4^2 + 5 = 21$. In the inductive step rewrite the $(k+1)$-expression as $4\left(4^{k+1} + 5^{2k-1}\right) + 21 \cdot 5^{2k-1}$ so that both terms are multiples of 21.

## Solution

Claim: for every positive integer $n$, $21$ divides $4^{n+1} + 5^{2n-1}$.

**Base case ($n = 1$).** $4^{2} + 5^{1} = 16 + 5 = 21$, which is divisible by $21$.

**Inductive step.** Assume that $21$ divides $4^{k+1} + 5^{2k-1}$ for an integer $k \ge 1$, say $4^{k+1} + 5^{2k-1} = 21m$ for an integer $m$. Then
$$4^{k+2} + 5^{2k+1} = 4 \cdot 4^{k+1} + 25 \cdot 5^{2k-1} = 4\left(4^{k+1} + 5^{2k-1}\right) + 21 \cdot 5^{2k-1} = 21\left(4m + 5^{2k-1}\right),$$
which is a multiple of $21$. This is the statement for $k+1$.

**Conclusion.** By the principle of mathematical induction, $21$ divides $4^{n+1} + 5^{2n-1}$ for every positive integer $n$.
