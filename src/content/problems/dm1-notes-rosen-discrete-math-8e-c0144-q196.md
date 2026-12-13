---
id: dm1-notes-rosen-discrete-math-8e-c0144-q196
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)
paper_slug: rosen-dm-8e-s2.3
question_number: 70
question_label: '70'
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
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0144-q195
---

## Problem

70. Draw graphs of each of these functions.

a) $f(x) = \lceil 3x - 2 \rceil \quad$ b) $f(x) = \lceil 0.2x \rceil \quad$ c) $f(x) = \lfloor -1/x \rfloor \quad$ d) $f(x) = \lfloor x^2 \rfloor$

e) $f(x) = \lceil x/2 \rceil \lfloor x/2 \rfloor \quad$ f) $f(x) = \lfloor x/2 \rfloor + \lceil x/2 \rceil \quad$ g) $f(x) = \lfloor 2 \lceil x/2 \rceil + \frac{1}{2} \rfloor$

## Hint

As in the previous exercise, find the break points of each function and the constant value between consecutive break points. For (d) the function is not a step function in the usual sense: it follows the parabola $x^2$ from below.

## Solution

a) $\lceil 3x - 2 \rceil$: staircase of width $1/3$, jumps where $3x - 2$ crosses an integer.

b) $\lceil 0.2x \rceil = \lceil x/5 \rceil$: staircase of width 5, jumps at multiples of 5.

c) $\lfloor -1/x \rfloor$: undefined at 0; hyperbola-like steps, negative for $x > 0$ and positive for $x < 0$, approaching 0 at $\pm\infty$.

d) $\lfloor x^2 \rfloor$: the graph is the curve $y = x^2$ rounded down, drawn as horizontal steps of increasing width: on each interval where $k \le x^2 < k+1$ the value is $k$, giving a staircase that follows the parabola from below, symmetric about the $y$-axis.

e) $\lceil x/2 \rceil \lfloor x/2 \rfloor$: on $[2k, 2k+2)$ we have $\lfloor x/2 \rfloor = k$ and $\lceil x/2 \rceil = k$ for $x = 2k$ but $k+1$ for $x > 2k$: the graph is $k^2$ at even integers and $k(k+1)$ on $(2k, 2k+2)$.

f) $\lfloor x/2 \rfloor + \lceil x/2 \rceil$: at every integer $x$ the two terms add to $x$, while on $(2k, 2k+2)$ the value is $2k+1$. The graph is a staircase of width 2 at height $2k+1$, dipping to $2k$ at the even integers.

g) $\lfloor 2 \lceil x/2 \rceil + 1/2 \rfloor$: since $\lceil x/2 \rceil$ is an integer, $2\lceil x/2 \rceil$ is an even integer, and adding $1/2$ then flooring gives $2\lceil x/2 \rceil$. So $g(x) = 2\lceil x/2 \rceil$: a staircase of width 2 with jumps at even integers, equal to $2k$ on $(2k-2, 2k]$.
