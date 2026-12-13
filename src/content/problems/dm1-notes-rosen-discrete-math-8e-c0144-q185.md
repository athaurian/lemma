---
id: dm1-notes-rosen-discrete-math-8e-c0144-q185
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)
paper_slug: rosen-dm-8e-s2.3
question_number: 59
question_label: '59'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q185.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 187)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0144-q184
---

## Problem

59. Let $a$ and $b$ be real numbers with $a < b$. Use the floor and/or ceiling functions to express the number of integers $n$ that satisfy the inequality $a < n < b$.

## Hint

The smallest integer $> a$ is $\lfloor a \rfloor + 1$, and the largest $< b$ is $\lceil b \rceil - 1$.

## Solution

The smallest integer satisfying $a < n$ is $\lfloor a \rfloor + 1$, and the largest satisfying $n < b$ is $\lceil b \rceil - 1$. Hence the number of integers is
$(\lceil b \rceil - 1) - (\lfloor a \rfloor + 1) + 1 = \boxed{\lceil b \rceil - \lfloor a \rfloor - 1}$ (which may be nonpositive if there is no integer in the interval).
