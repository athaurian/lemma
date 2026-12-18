---
id: dm1-notes-rosen-discrete-math-8e-c0194-q25
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)
paper_slug: dm1-notes-rosen-discrete-math-8e-c0194
question_number: 25
question_label: '2.4 #25'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 2
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 201)
has_diagram: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0194-q26
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0194-q26
---

## Problem

For each of these lists of integers, provide a simple formula or rule that generates the terms of an integer sequence that begins with the given list. Assuming that your formula or rule is correct, determine the next three terms of the sequence.

a) 1, 0, 1, 1, 0, 0, 1, 1, 1, 0, 0, 0, 1, ...

b) 1, 2, 2, 3, 4, 4, 5, 6, 6, 7, 8, 8, ...

c) 1, 0, 2, 0, 4, 0, 8, 0, 16, 0, ...

d) 3, 6, 12, 24, 48, 96, 192, ...

e) 15, 8, 1, -6, -13, -20, -27, ...

f) 3, 5, 8, 12, 17, 23, 30, 38, 47, ...

g) 2, 16, 54, 128, 250, 432, 686, ...

h) 2, 3, 7, 25, 121, 721, 5041, 40321, ...

## Hint

The intended rule for each list is the simplest one visible in the structure: block lengths, repeated blocks, alternating terms, constant ratios or differences, or comparison with a familiar sequence such as $n!$.

## Solution

One natural rule for each list and the next three terms:

a) One 1, one 0, two 1s, two 0s, three 1s, three 0s, ... (block $k$ has length $k$, alternating between 1 and 0). Next: $\boxed{1, 1, 1}$.

b) Blocks $(1,2,2), (3,4,4), (5,6,6), (7,8,8), \dots$, that is, each block is $(2j-1, 2j, 2j)$ for $j = 1, 2, 3, \dots$. Next: $\boxed{9, 10, 10}$.

c) Alternating powers of 2 with 0: $2^{j}, 0$ for $j = 0, 1, 2, \dots$. Next: $\boxed{32, 0, 64}$.

d) Geometric with ratio 2. Next: $\boxed{384, 768, 1536}$.

e) Arithmetic with difference $-7$. Next: $\boxed{-34, -41, -48}$.

f) The $n$th term adds $n+1$: differences are $2, 3, 4, 5, \dots$. Next: $\boxed{57, 68, 80}$.

g) $2n^3$ for $n = 1, 2, \dots$. Next: $\boxed{1024, 1458, 2000}$.

h) $n! + 1$ for $n = 1, 2, \dots$. Next: $9!+1 = \boxed{362881}$, $10!+1 = \boxed{3628801}$, $11!+1 = \boxed{39916801}$.
