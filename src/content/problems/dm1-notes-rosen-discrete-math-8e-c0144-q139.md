---
id: dm1-notes-rosen-discrete-math-8e-c0144-q139
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)
paper_slug: rosen-dm-8e-s2.3
question_number: 13
question_label: '13'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q139.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 185)
rubric_files: []
references:
  - kind: problem
    id: dm1-notes-rosen-discrete-math-8e-c0144-q138
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0144-q137
---

## Problem

13. Which functions in Exercise 12 are onto?

## Hint

A function $\mathbb{Z} \to \mathbb{Z}$ is onto when every integer is an output. For each candidate, solve $f(n) = k$ for $n$ and check whether the solution is an integer.

## Solution

a) $f(n) = n - 1$: onto, since $n = k + 1$ gives $f(n) = k$ for any $k \in \mathbb{Z}$.

b) $f(n) = n^2 + 1$: not onto, e.g. $k = 0$ has no preimage ($n^2 + 1 \ge 1$).

c) $f(n) = n^3$: not onto, e.g. $k = 2$ (no integer cubes to 2).

d) $f(n) = \lceil n/2 \rceil$: onto, since $n = 2k$ gives $\lceil n/2 \rceil = k$.

So (a) and (d) are onto.
