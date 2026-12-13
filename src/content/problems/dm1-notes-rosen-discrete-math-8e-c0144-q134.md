---
id: dm1-notes-rosen-discrete-math-8e-c0144-q134
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)
paper_slug: rosen-dm-8e-s2.3
question_number: 8
question_label: '8'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q134.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 185)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0144-q135
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0144-q135
---

## Problem

8. Find these values.

a) $\lfloor 1.1 \rfloor \quad$ b) $\lceil 1.1 \rceil \quad$ c) $\lfloor -0.1 \rfloor \quad$ d) $\lceil -0.1 \rceil \quad$ e) $\lceil 2.99 \rceil \quad$ f) $\lceil -2.99 \rceil \quad$ g) $\lfloor \frac{1}{2} + \lceil \frac{1}{2} \rceil \rfloor \quad$ h) $\lceil \lfloor \frac{1}{2} \rfloor + \lceil \frac{1}{2} \rceil + \frac{1}{2} \rceil$

## Hint

$\lfloor x \rfloor$ is the largest integer $\le x$ and $\lceil x \rceil$ is the smallest integer $\ge x$. Work from the innermost brackets outward.

## Solution

a) $\lfloor 1.1 \rfloor = \boxed{1}$.

b) $\lceil 1.1 \rceil = \boxed{2}$.

c) $\lfloor -0.1 \rfloor = \boxed{-1}$ (round down, toward $-\infty$).

d) $\lceil -0.1 \rceil = \boxed{0}$.

e) $\lceil 2.99 \rceil = \boxed{3}$.

f) $\lceil -2.99 \rceil = \boxed{-2}$.

g) $\lfloor \frac{1}{2} + \lceil \frac{1}{2} \rceil \rfloor = \lfloor \frac{1}{2} + 1 \rfloor = \lfloor 1.5 \rfloor = \boxed{1}$.

h) $\lceil \lfloor \frac{1}{2} \rfloor + \lceil \frac{1}{2} \rceil + \frac{1}{2} \rceil = \lceil 0 + 1 + 0.5 \rceil = \lceil 1.5 \rceil = \boxed{2}$.
