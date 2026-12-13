---
id: dm1-notes-rosen-discrete-math-8e-c0144-q195
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)
paper_slug: rosen-dm-8e-s2.3
question_number: 69
question_label: '69'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 3
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 187)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0144-q196
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0144-q196
---

## Problem

69. Draw graphs of each of these functions.

a) $f(x) = \lfloor x + \frac{1}{2} \rfloor \quad$ b) $f(x) = \lfloor 2x + 1 \rfloor \quad$ c) $f(x) = \lceil x/3 \rceil \quad$ d) $f(x) = \lceil 1/x \rceil$

e) $f(x) = \lceil x - 2 \rceil + \lfloor x + 2 \rfloor \quad$ f) $f(x) = \lfloor 2x \rfloor \lceil x/2 \rceil \quad$ g) $f(x) = \lceil \lfloor x - \frac{1}{2} \rfloor + \frac{1}{2} \rceil$

## Hint

For each one, determine the constant value on each interval between consecutive "break points" (where an argument of a floor or ceiling crosses an integer). Drawing a table of values over one period of the pattern is enough.

## Solution

a) $\lfloor x + 1/2 \rfloor = k$ on $[k - 1/2, k + 1/2)$: a staircase with jumps at half-integers, value $k$ on each interval of width 1 centered at $k$.

b) $\lfloor 2x + 1 \rfloor = \lfloor 2x \rfloor + 1$: staircase of width $1/2$, same steps as Exercise 65 shifted up by 1.

c) $\lceil x/3 \rceil = k$ on $(3(k-1), 3k]$: staircase of width 3, jumps at multiples of 3.

d) $\lceil 1/x \rceil$: undefined at $x = 0$. For $x > 0$ the graph is a steep staircase decreasing toward 1 as $x$ grows, with jumps where $1/x$ crosses an integer (at $x = 1/k$); for $x < 0$ it is symmetric in shape, negative.

e) $\lceil x - 2 \rceil + \lfloor x + 2 \rfloor = \lceil x \rceil - 2 + \lfloor x \rfloor + 2 = \lceil x \rceil + \lfloor x \rfloor$: equals $2x$ when $x$ is an integer and $2\lfloor x \rfloor + 1$ otherwise; a staircase with jumps at every integer, symmetric about the line $y = 2x$ at integers.

f) $\lfloor 2x \rfloor \lceil x/2 \rceil$: piecewise constant on the intervals $[k/2, (k+1)/2)$ (where $\lfloor 2x \rfloor = k$), further split by multiples of 2 (where $\lceil x/2 \rceil$ jumps); the graph is a staircase whose step values are products of the two factors.

g) Since $\lfloor x - 1/2 \rfloor$ is an integer, $\lceil \lfloor x - 1/2 \rfloor + 1/2 \rceil = \lfloor x - 1/2 \rfloor + 1$: a staircase with jumps at half-integers, value $k$ on $[k - 1/2, k + 1/2)$.
