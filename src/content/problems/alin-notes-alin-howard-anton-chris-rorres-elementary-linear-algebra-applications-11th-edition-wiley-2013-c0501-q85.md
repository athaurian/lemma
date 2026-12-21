---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q85"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es93"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q85.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 527 / book p. 513)"
rubric_files: []
has_diagram: false
---

## Problem

A certain computer can execute 10 gigaflops per second. Use Formula (5) to find the time required to solve the system using Gauss-Jordan elimination.

(a) A system of 1000 equations in 1000 unknowns.

(b) A system of 10,000 equations in 10,000 unknowns.

(c) A system of 100,000 equations in 100,000 unknowns.

## Hint

Formula (5) gives the flop count $\frac{2}{3}n^3 + \frac{3}{2}n^2 - \frac{7}{6}n$, and time is flops divided by $10^{10}$ flops per second.

## Solution

Using $\frac{2}{3}n^3 + \frac{3}{2}n^2 - \frac{7}{6}n$ flops and $10^{10}$ flops/s:

(a) $n = 1000$: about $6.68 \times 10^8$ flops, so about $0.067$ seconds.

(b) $n = 10{,}000$: about $6.67 \times 10^{11}$ flops, so about $66.7$ seconds.

(c) $n = 100{,}000$: about $6.67 \times 10^{14}$ flops, so about $66{,}668$ seconds, roughly $18.5$ hours.

For large $n$ the count is dominated by $\frac{2}{3}n^3$, so each tenfold increase of $n$ multiplies the time by about $1000$.
