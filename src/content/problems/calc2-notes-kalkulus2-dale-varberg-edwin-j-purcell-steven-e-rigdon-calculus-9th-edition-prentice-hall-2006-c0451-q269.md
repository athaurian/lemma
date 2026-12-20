---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q269"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 43
question_label: "9.2 Exercise 43"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 471)"
rubric_files: []
has_diagram: true
has_illegible: false
---
## Problem

43. Suppose that one has an unlimited supply of identical blocks each 1 unit long.

(a) Show that they may be stacked as in Figure 8 without toppling. *Hint:* Consider centers of mass.

(b) How far can one make the top block protrude to the right of the bottom block using this method of stacking?

![Stacked blocks with harmonic overhang](/diagrams/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q269-fig1.svg)

## Hint

The stack is stable when the center of mass of every top portion lies above the block supporting it.

## Solution

**(a)** Number the blocks from the top, block $1$ being the top one. Place them so that block $n+1$ is shifted $\frac{1}{2n}$ to the left of block $n$, as in Figure 8, where the offsets read $\frac{1}{2}$, $\frac{1}{4}$, $\frac{1}{6}$, ...

We show by induction that the center of mass $c_k$ of the top $k$ blocks lies exactly above the right edge of block $k+1$. Put the right edge of block $1$ at $x = 0$. Its center is at $-\frac{1}{2}$, and block $2$'s right edge is at $-\frac{1}{2}$, so $c_1 = -\frac{1}{2}$ is the right edge of block $2$.

Assume $c_k$ is the right edge of block $k+1$. The center of block $k+1$ is $\frac{1}{2}$ to the left of its right edge, so

$$c_{k+1} = \frac{k\,c_k + \left(c_k - \frac{1}{2}\right)}{k+1} = c_k - \frac{1}{2(k+1)},$$

which is exactly the right edge of block $k+2$. Since the center of mass of the top $k$ blocks never lies beyond the edge of the supporting block, no block topples.

**(b)** The total protrusion of the top block beyond the bottom block is

$$\frac{1}{2} + \frac{1}{4} + \frac{1}{6} + \cdots + \frac{1}{2n} = \frac{1}{2}\left(1 + \frac{1}{2} + \cdots + \frac{1}{n}\right).$$

The harmonic series diverges, so the protrusion can be made as large as desired by taking enough blocks. There is no finite maximum.
