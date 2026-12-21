---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.2, Exercise Set 10.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es102"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 553 / book p. 539)"
rubric_files: []
has_diagram: false
---

## Problem

A problem on a Babylonian tablet requires finding the length and width of a rectangle given that the length and the width add up to 10, while the length and one-fourth of the width add up to 7. The solution provided on the tablet consists of the following four statements:

> Multiply 7 by 4 to obtain 28.
> Take away 10 from 28 to obtain 18.
> Take one-third of 18 to obtain 6, the length.
> Take away 6 from 10 to obtain 4, the width.

Explain how these steps lead to the answer.

## Hint

Write the two conditions as a linear system in the length $l$ and width $w$, and watch what multiplying the second equation by 4 does.

## Solution

The conditions are
$$\begin{aligned} l + w &= 10, \\ l + \tfrac14 w &= 7. \end{aligned}$$
Multiplying the second equation by 4 gives $4l + w = 28$, which is the tablet's first step. Subtracting the first equation, $l + w = 10$, from it eliminates $w$:
$$(4l + w) - (l + w) = 28 - 10, \quad\text{so}\quad 3l = 18.$$
This is the second step. Dividing by 3 gives $l = 6$ (the third step), and substituting back gives $w = 10 - 6 = 4$ (the fourth step).

In modern language, the tablet is doing elimination: the coefficient $4$ clears the fraction, and the subtraction removes the width so that the length can be read off from a single equation.
