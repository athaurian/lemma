---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q112"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.3 (Linear Independence)"
paper_slug: "alin-anton-11e-es43"
question_number: 112
question_label: "TF(h)"
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 212)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(h) determine whether the statement is true or false, and justify your answer.

(h) The functions $f_1$ and $f_2$ are linearly dependent if there is a real number $x$ such that $k_1f_1(x) + k_2f_2(x) = 0$ for some scalars $k_1$ and $k_2$.

## Hint

A dependence must hold for all $x$, with fixed nonzero coefficients.

## Solution

**False.** The condition must hold for all $x$ in the interval, with the same scalars and not both zero. For example, $f_1(x) = x$ and $f_2(x) = 1$ satisfy $1 \cdot f_1(0) + 0 \cdot f_2(0) = 0$ at $x = 0$, yet they are linearly independent.
