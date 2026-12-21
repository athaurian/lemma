---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q87"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es93"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q87.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 527 / book p. 513)"
rubric_files: []
has_diagram: false
---

## Problem

A certain computer can execute 70 gigaflops per second. Use Table 1 to estimate the time required to perform the following operations on the invertible $10{,}000 \times 10{,}000$ matrix $A$.

(a) Execute the forward phase of Gauss-Jordan elimination.

(b) Execute the backward phase of Gauss-Jordan elimination.

(c) $LU$-decomposition of $A$.

(d) Find $A^{-1}$ by reducing $[A \mid I]$ to $[I \mid A^{-1}]$.

## Hint

Table 1 gives $\frac{2}{3}n^3$ for the forward phase and the $LU$-decomposition, $n^2$ for the backward phase, and $2n^3$ for computing $A^{-1}$.

## Solution

With $n = 10^4$ and $7 \times 10^{10}$ flops/s:

(a) Forward phase: $\frac{2}{3}n^3 \approx 6.67 \times 10^{11}$ flops, so about $9.5$ seconds.

(b) Backward phase: $n^2 = 10^8$ flops, so about $0.0014$ seconds.

(c) $LU$-decomposition: $\frac{2}{3}n^3 \approx 6.67 \times 10^{11}$ flops, so about $9.5$ seconds.

(d) $A^{-1}$: $2n^3 = 2 \times 10^{12}$ flops, so about $28.6$ seconds.
