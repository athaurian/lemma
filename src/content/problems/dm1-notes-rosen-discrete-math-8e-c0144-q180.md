---
id: dm1-notes-rosen-discrete-math-8e-c0144-q180
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)
paper_slug: rosen-dm-8e-s2.3
question_number: 54
question_label: '54'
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
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0144-q179
---

## Problem

54. Show that if $x$ is a real number and $n$ is an integer, then

a) $x \le n$ if and only if $\lceil x \rceil \le n$.

b) $n \le x$ if and only if $n \le \lfloor x \rfloor$.

## Hint

For (a): $\lceil x \rceil < x + 1$. For (b): $\lfloor x \rfloor$ is the largest integer $\le x$.

## Solution

a) ($\Rightarrow$) If $x \le n$ then $\lceil x \rceil < x + 1 \le n + 1$, so $\lceil x \rceil \le n$. ($\Leftarrow$) If $\lceil x \rceil \le n$ then $x \le \lceil x \rceil \le n$.

b) ($\Rightarrow$) If $n \le x$, the integer $n$ is at most $x$, so it is at most the largest such integer: $n \le \lfloor x \rfloor$. ($\Leftarrow$) If $n \le \lfloor x \rfloor$ then $n \le \lfloor x \rfloor \le x$.
