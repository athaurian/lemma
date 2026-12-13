---
id: "dm1-worksheet-latihan-induksi-matematika-kelas-c-h-q02"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Latihan Induksi Matematika (Worksheet Discrete Mathematics 1)"
paper_slug: "dm1-worksheet-latihan-induksi-matematika-kelas-c-h"
question_number: 2
question_label: "2"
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

Buktikan bahwa $n^2 + 3 \le 2^n$ berlaku untuk semua bilangan asli $n \ge 5$.

## Hint

Induct on $n$ starting at $n = 5$. In the inductive step, expand $(k+1)^2 + 3$ and show that the extra term $2k+1$ fits inside $2^k$ when $k \ge 5$.

## Solution

Let $P(n)$ be the statement $n^2 + 3 \le 2^n$ for a natural number $n \ge 5$. Prove $P(n)$ for all $n \ge 5$ by induction.

**Base case ($n = 5$).** $5^2 + 3 = 28$ and $2^5 = 32$, so $28 \le 32$ and $P(5)$ is true.

**Inductive step.** Assume $P(k)$ is true for an integer $k \ge 5$, that is, $k^2 + 3 \le 2^k$. Then
$$(k+1)^2 + 3 = (k^2 + 3) + (2k + 1) \le 2^k + (2k + 1).$$
For $k \ge 5$ we have $2k + 1 \le k^2$, because $k^2 - 2k - 1 = (k-1)^2 - 2 \ge 16 - 2 > 0$, and $k^2 \le k^2 + 3 \le 2^k$. Therefore $2k + 1 \le 2^k$, which gives
$$(k+1)^2 + 3 \le 2^k + 2^k = 2^{k+1},$$
which is $P(k+1)$.

By the principle of mathematical induction, $P(n)$ is true for every natural number $n \ge 5$.
