---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex65"
question_number: 12
question_label: "T2"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q20.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 407 / book p. 393)"
rubric_files: []
has_diagram: false
---

## Problem

T2. $(0, -10), (1, -1), (2, 0), (3, 5), (4, 26)$

In Exercises T1-T7, find the normal system for the least squares cubic fit $y = a_0 + a_1x + a_2x^2 + a_3x^3$ to the data points. Solve the system and show that the result is reasonable by graphing the fitted curve and plotting the data in the same coordinate system.

## Hint

Build the $5 \times 4$ design matrix and solve the normal system.

## Solution

The normal system is
$$\begin{aligned} 5a_0 + 10a_1 + 30a_2 + 100a_3 &= 20 \\ 10a_0 + 30a_1 + 100a_2 + 354a_3 &= 118 \\ 30a_0 + 100a_1 + 354a_2 + 1300a_3 &= 460 \\ 100a_0 + 354a_1 + 1300a_2 + 4890a_3 &= 1798 \end{aligned}$$
whose solution is $a_0 = -10$, $a_1 = 17$, $a_2 = -10$, $a_3 = 2$. Thus
$$y = -10 + 17x - 10x^2 + 2x^3.$$
The cubic passes through all five data points ($2x^3 - 10x^2 + 17x - 10$ at $x = 0,1,2,3,4$ gives $-10,-1,0,5,26$), so the fit is exact.
