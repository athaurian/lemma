---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-11e-es41"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 190)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. A23, Answers to Exercises)"
has_diagram: false
---

## Problem

The set of all pairs of real numbers of the form $(x, y)$, where $x \ge 0$, with the standard operations on $\mathbb{R}^2$.

## Hint

Check scalar multiplication by a negative scalar, and the additive inverse of a vector with $x > 0$.

## Solution

Let $W = \{(x, y) : x \ge 0\}$. Axiom 6 fails because $W$ is not closed under scalar multiplication: $(1, 0) \in W$ but $(-1)(1, 0) = (-1, 0) \notin W$. Axiom 5 fails as well, because the negative of $(1, 0)$ is $(-1, 0)$, which is not in $W$. The remaining axioms hold: addition and multiplication by nonnegative scalars keep $x \ge 0$, and $(0, 0) \in W$.

## Rubric Notes

Official answer (Answers to Exercises, p. A23): 5. Not a vector space, Axioms 5 and 6 fail.
