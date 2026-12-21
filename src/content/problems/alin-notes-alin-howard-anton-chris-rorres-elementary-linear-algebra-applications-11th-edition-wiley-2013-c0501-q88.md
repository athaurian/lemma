---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q88"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es93"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q88.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 527 / book p. 513)"
rubric_files: []
has_diagram: false
---

## Problem

The IBM Sequoia computer can operate at speeds in excess of 16 petaflops per second ($1$ petaflop $= 10^{15}$ flops). Use Table 1 to estimate the time required to perform the following operations on an invertible $100{,}000 \times 100{,}000$ matrix $A$.

(a) Execute the forward phase of Gauss-Jordan elimination.

(b) Execute the backward phase of Gauss-Jordan elimination.

(c) $LU$-decomposition of $A$.

(d) Find $A^{-1}$ by reducing $[A \mid I]$ to $[I \mid A^{-1}]$.

## Hint

Use $n = 10^5$ and $1.6 \times 10^{16}$ flops/s.

## Solution

With $n = 10^5$ and $1.6 \times 10^{16}$ flops/s:

(a) Forward phase: $\frac{2}{3}n^3 \approx 6.67 \times 10^{14}$ flops, so about $0.042$ seconds.

(b) Backward phase: $n^2 = 10^{10}$ flops, so about $6.3 \times 10^{-7}$ seconds.

(c) $LU$-decomposition: $\frac{2}{3}n^3 \approx 6.67 \times 10^{14}$ flops, so about $0.042$ seconds.

(d) $A^{-1}$: $2n^3 = 2 \times 10^{15}$ flops, so about $0.125$ seconds.
