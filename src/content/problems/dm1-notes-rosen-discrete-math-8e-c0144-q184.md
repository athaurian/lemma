---
id: dm1-notes-rosen-discrete-math-8e-c0144-q184
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)
paper_slug: rosen-dm-8e-s2.3
question_number: 58
question_label: '58'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q184.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 187)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0144-q185
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0144-q185
---

## Problem

58. Let $a$ and $b$ be real numbers with $a < b$. Use the floor and/or ceiling functions to express the number of integers $n$ that satisfy the inequality $a \le n \le b$.

## Hint

The smallest integer $\ge a$ is $\lceil a \rceil$, the largest $\le b$ is $\lfloor b \rfloor$; count the integers in that closed range.

## Solution

The smallest integer satisfying $a \le n$ is $\lceil a \rceil$, and the largest satisfying $n \le b$ is $\lfloor b \rfloor$. Hence the number of integers is
$\boxed{\lfloor b \rfloor - \lceil a \rceil + 1}$ (which may be nonpositive if there is no integer in the interval).
