---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q89"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es93"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q89.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 528 / book p. 514)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Approximate the time required to execute the forward phase of Gauss-Jordan elimination for a system of 100,000 equations in 100,000 unknowns using a computer that can execute 1 gigaflop per second. Do the same for the backward phase. (See Table 1.)

(b) How many gigaflops per second must a computer be able to execute to find the $LU$-decomposition of a matrix of size $10{,}000 \times 10{,}000$ in less than $0.5$ s? (See Table 1.)

## Hint

Forward phase $\approx \frac{2}{3}n^3$, backward phase $\approx n^2$. Flops per second is flops divided by time.

## Solution

(a) $n = 10^5$ and $10^9$ flops/s. Forward phase: $\frac{2}{3} \times 10^{15} \approx 6.67 \times 10^{14}$ flops, so about $6.67 \times 10^5$ seconds, roughly $7.7$ days. Backward phase: $10^{10}$ flops, so about $10$ seconds.

(b) For $n = 10^4$, the $LU$-decomposition needs about $\frac{2}{3}n^3 \approx 6.67 \times 10^{11}$ flops. To finish in $0.5$ s the computer must execute $6.67 \times 10^{11}/0.5 \approx 1.33 \times 10^{12}$ flops/s, about $1333$ gigaflops per second.
