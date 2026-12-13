---
id: dm1-notes-rosen-discrete-math-8e-c0144-q048
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.1 Exercises (Sets)
paper_slug: rosen-dm-8e-s2.1
question_number: 48
question_label: '48'
points: null
language: en
topics:
- sets
- predicate-logic
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q048.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 156)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0144-q047
---

## Problem

48. Find the truth set of each of these predicates where the domain is the set of integers.

a) $P(x)$: $x^3 \ge 1 \quad$ b) $Q(x)$: $x^2 = 2 \quad$ c) $R(x)$: $x < x^2$

## Hint

For (a) note that negative integers cube to negative numbers and $0^3 = 0$. For (c) rewrite as $x^2 - x > 0$.

## Solution

a) $x^3 \ge 1$: for negative $x$, $x^3 < 0$, and $0^3 = 0 < 1$, so we need $x \ge 1$. Truth set: $\boxed{\{x \in \mathbb{Z} \mid x \ge 1\}}$.

b) No integer squares to 2, so the truth set is $\boxed{\emptyset}$.

c) $x < x^2$ means $x(x - 1) > 0$, i.e. $x \le -1$ or $x \ge 2$. Truth set: $\boxed{\{x \in \mathbb{Z} \mid x \le -1 \text{ or } x \ge 2\}}$.
