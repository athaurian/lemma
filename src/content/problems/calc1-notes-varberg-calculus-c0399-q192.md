---
id: calc1-notes-varberg-calculus-c0399-q192
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.8'
paper_slug: calc1-notes-varberg-calculus-c0399-7-8
question_number: 25
question_label: '25'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q192.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 424)
rubric_files: []
has_diagram: false
duplicate_of: calc1-notes-varberg-calculus-c0399-q194
also_appeared_in:
- calc1-notes-varberg-calculus-c0399-q194
- calc1-notes-varberg-calculus-c0399-q193
- calc1-notes-varberg-calculus-c0399-q191
- calc1-notes-varberg-calculus-c0399-q190
- calc1-notes-varberg-calculus-c0399-q189
references:
  - kind: problem
    label: Problem 14
    id: calc1-notes-varberg-calculus-c0399-q181

---

## Problem

Use the Improved Euler Method with $h=0.2$ on $y^{\prime} = x^2$, $y(0) = 0$, $[0,1]$ and compare with the Euler result of Problem 14.

## Hint

$k_1 = x^2$, $k_2 = (x+0.2)^2$.

## Solution

Improved Euler gives

$$
\begin{array}{c|cccccc}
x & 0 & 0.2 & 0.4 & 0.6 & 0.8 & 1.0\\ \hline
y & 0 & 0.004 & 0.024 & 0.076 & 0.176 & \boxed{0.34}
\end{array}
$$

which is larger than the Euler values of Problem 14 (0.24 at $x=1$) and closer to the exact $1/3$.
