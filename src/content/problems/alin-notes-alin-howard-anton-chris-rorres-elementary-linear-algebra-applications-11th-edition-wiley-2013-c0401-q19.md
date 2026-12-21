---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex65"
question_number: 11
question_label: "T1"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q19.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 407 / book p. 393)"
rubric_files: []
has_diagram: false
---

## Problem

T1. $(-1, -14), (0, -5), (1, -4), (2, 1), (3, 22)$

In Exercises T1-T7, find the normal system for the least squares cubic fit $y = a_0 + a_1x + a_2x^2 + a_3x^3$ to the data points. Solve the system and show that the result is reasonable by graphing the fitted curve and plotting the data in the same coordinate system.

## Hint

With rows $(1, x_i, x_i^2, x_i^3)$, form $M^TM$ and $M^T\mathbf{y}$ and solve the $4 \times 4$ system.

## Solution

For these five points the normal system is
$$\begin{aligned} 5a_0 + 5a_1 + 15a_2 + 35a_3 &= 0 \\ 5a_0 + 15a_1 + 35a_2 + 99a_3 &= 78 \\ 15a_0 + 35a_1 + 99a_2 + 275a_3 &= 184 \\ 35a_0 + 99a_1 + 275a_2 + 795a_3 &= 612 \end{aligned}$$
whose solution is $a_0 = -5$, $a_1 = 3$, $a_2 = -4$, $a_3 = 2$. Thus
$$y = -5 + 3x - 4x^2 + 2x^3.$$
This cubic passes through all five data points exactly ($2x^3 - 4x^2 + 3x - 5$ at $x = -1, 0, 1, 2, 3$ gives $-14, -5, -4, 1, 22$), so the fit reproduces the data perfectly.
