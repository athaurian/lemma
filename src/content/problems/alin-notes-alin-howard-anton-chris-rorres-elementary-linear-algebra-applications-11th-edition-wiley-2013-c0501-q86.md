---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q86"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es93"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q86.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 527 / book p. 513)"
rubric_files: []
has_diagram: false
---

## Problem

A certain computer can execute 100 gigaflops per second. Use Formula (5) to find the time required to solve the system using Gauss-Jordan elimination.

(a) A system of 10,000 equations in 10,000 unknowns.

(b) A system of 100,000 equations in 100,000 unknowns.

(c) A system of 1,000,000 equations in 1,000,000 unknowns.

## Hint

Time is flops divided by $10^{11}$ flops per second, with flops given by Formula (5).

## Solution

Using $\frac{2}{3}n^3 + \frac{3}{2}n^2 - \frac{7}{6}n$ flops and $10^{11}$ flops/s:

(a) $n = 10^4$: about $6.67 \times 10^{11}$ flops, so about $6.67$ seconds.

(b) $n = 10^5$: about $6.67 \times 10^{14}$ flops, so about $6668$ seconds, roughly $1.85$ hours.

(c) $n = 10^6$: about $6.67 \times 10^{17}$ flops, so about $6.67 \times 10^6$ seconds, roughly $77$ days.
