---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex11"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 22 / book p. 8)"
rubric_files: []
has_diagram: false
---

## Problem

In each part, determine whether the equation is linear in $x_1$, $x_2$, and $x_3$.

(a) $x_1 + 5x_2 - \sqrt{2}\,x_3 = 1$

(b) $x_1 + 3x_2 + x_1x_3 = 2$

(c) $x_1 = -7x_2 + 3x_3$

(d) $x_1^{-2} + x_2 + 8x_3 = 5$

(e) $x_1^{3/5} - 2x_2 + x_3 = 4$

(f) $\pi x_1 - \sqrt{2}\,x_2 = 7^{1/3}$

## Hint

A linear equation contains each variable only to the first power, multiplied by a constant coefficient: no products of variables, no variables in denominators, roots, or arguments of other functions.

## Solution

(a) Linear: each variable appears to the first power with a constant coefficient.

(b) Not linear: the term $x_1x_3$ is a product of two variables.

(c) Linear: rewriting as $x_1 + 7x_2 - 3x_3 = 0$ shows first powers only.

(d) Not linear: $x_1^{-2}$ puts a variable in a denominator (power $-2$).

(e) Not linear: $x_1^{3/5}$ is a fractional power of a variable.

(f) Linear: $\pi$ and $\sqrt{2}$ are constants, so $\pi x_1 - \sqrt{2}\,x_2 = 7^{1/3}$ has the form $a_1x_1 + a_2x_2 = b$.