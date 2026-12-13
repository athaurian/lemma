---
id: dm1-notes-rosen-discrete-math-8e-c0144-q047
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.1 Exercises (Sets)
paper_slug: rosen-dm-8e-s2.1
question_number: 47
question_label: '47'
points: null
language: en
topics:
- sets
- predicate-logic
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q047.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 156)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0144-q048
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0144-q048
---

## Problem

47. Find the truth set of each of these predicates where the domain is the set of integers.

a) $P(x)$: $x^2 < 3 \quad$ b) $Q(x)$: $x^2 > x \quad$ c) $R(x)$: $2x + 1 = 0$

## Hint

Solve each inequality or equation over the integers. For $x^2 > x$ factor as $x(x - 1) > 0$ and test the sign of each factor.

## Solution

a) $x^2 < 3$ with $x \in \mathbb{Z}$ gives $\boxed{x \in \{-1, 0, 1\}}$.

b) $x^2 > x$ means $x(x - 1) > 0$, which holds when both factors are positive ($x \ge 2$) or both negative ($x \le -1$). Truth set: $\boxed{\{x \in \mathbb{Z} \mid x \le -1 \text{ or } x \ge 2\}}$.

c) $2x + 1 = 0$ gives $x = -1/2 \notin \mathbb{Z}$, so the truth set is $\boxed{\emptyset}$.
