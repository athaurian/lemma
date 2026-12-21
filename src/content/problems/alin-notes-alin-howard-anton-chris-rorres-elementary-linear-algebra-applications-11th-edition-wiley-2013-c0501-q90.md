---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q90"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es93"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q90.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 528 / book p. 514)"
rubric_files: []
has_diagram: false
---

## Problem

About how many teraflops per second must a computer be able to execute to find the inverse of a matrix of size $100{,}000 \times 100{,}000$ in less than $0.5$ s? ($1$ teraflop $= 10^{12}$ flops.)

## Hint

Table 1 gives about $2n^3$ flops to compute $A^{-1}$.

## Solution

For $n = 10^5$, computing $A^{-1}$ requires about
$$2n^3 = 2 \times 10^{15} \text{ flops}.$$
To finish in $0.5$ s the machine needs
$$\frac{2 \times 10^{15}}{0.5} = 4 \times 10^{15} \text{ flops/s} = 4000 \text{ teraflops/s}.$$
