---
id: dm1-notes-rosen-discrete-math-8e-c0144-q179
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)
paper_slug: rosen-dm-8e-s2.3
question_number: 53
question_label: '53'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 2
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 186)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0144-q180
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0144-q180
---

## Problem

53. Show that if $x$ is a real number and $n$ is an integer, then

a) $x < n$ if and only if $\lfloor x \rfloor < n$.

b) $n < x$ if and only if $n < \lceil x \rceil$.

## Hint

For (a): from $x < n$, an integer below $n$ cannot exceed $n - 1$. For the converse use $\lfloor x \rfloor + 1 > x$. For (b) use $\lceil x \rceil < x + 1$ and $x \le \lceil x \rceil$.

## Solution

a) ($\Rightarrow$) If $x < n$ then $\lfloor x \rfloor \le x < n$, so the integer $\lfloor x \rfloor$ satisfies $\lfloor x \rfloor \le n - 1 < n$. ($\Leftarrow$) If $\lfloor x \rfloor < n$ then $\lfloor x \rfloor \le n - 1$, so $x < \lfloor x \rfloor + 1 \le n$, i.e. $x < n$.

b) ($\Rightarrow$) If $n < x$ then $n < x \le \lceil x \rceil$. ($\Leftarrow$) If $n < \lceil x \rceil$ then $n + 1 \le \lceil x \rceil < x + 1$ (by Exercise 51), so $n < x$.
