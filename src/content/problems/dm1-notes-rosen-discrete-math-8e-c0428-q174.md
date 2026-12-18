---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q174"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.3 - Permutations and Combinations"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 47
question_label: "6.3 Exercise 47"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q174.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 459)"
rubric_files: []
has_diagram: false
---

## Problem

There are six runners in the 100-yard dash. How many ways are there for three medals to be awarded if ties are possible? (The runner or runners who finish with the fastest time receive gold medals, the runner or runners who finish with exactly one runner ahead receive silver medals, and the runner or runners who finish with exactly two runners ahead receive bronze medals.)

## Hint

Apply the medal rule literally: silver exists only when exactly one runner is ahead, bronze only when exactly two are. Split into cases by the size of the gold group.

## Solution

Case by the number $g$ of gold medalists.

- $g \ge 3$: the next runner has at least 3 ahead, so only gold is awarded: $\binom{6}{3}+\binom{6}{4}+\binom{6}{5}+\binom{6}{6} = 42$.
- $g = 2$: the next group has exactly 2 ahead and receives bronze: $\binom{6}{2}(2^4 - 1) = 15 \cdot 15 = 225$.
- $g = 1$: exactly one runner is ahead of the second group, so silver is awarded to a nonempty group. If the silver group has one runner, the third group has exactly 2 ahead and receives bronze; otherwise nobody has exactly 2 ahead.
  - silver group of size 1: $6 \cdot 5 \cdot (2^4 - 1) = 450$;
  - silver group larger: $6 \sum_{s=2}^{5}\binom{5}{s} = 6 \cdot 26 = 156$.

Total: $42 + 225 + 450 + 156 = \boxed{873}$.
