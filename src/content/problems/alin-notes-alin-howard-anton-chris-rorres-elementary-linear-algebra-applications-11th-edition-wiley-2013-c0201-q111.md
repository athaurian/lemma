---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q111"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.3 (Linear Independence)"
paper_slug: "alin-anton-11e-es43"
question_number: 111
question_label: "TF(g)"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 212)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(h) determine whether the statement is true or false, and justify your answer.

(g) The three polynomials $(x - 1)(x + 2)$, $x(x + 2)$, and $x(x - 1)$ are linearly independent.

## Hint

Evaluate a combination at $x = 0$, $x = 1$, and $x = -2$.

## Solution

**True.** Suppose
$$c_1(x-1)(x+2) + c_2x(x+2) + c_3x(x-1) = 0.$$
At $x = 0$: $-2c_1 = 0$, so $c_1 = 0$. At $x = 1$: $3c_2 = 0$, so $c_2 = 0$. At $x = -2$: $6c_3 = 0$, so $c_3 = 0$. Hence the three polynomials are linearly independent.
