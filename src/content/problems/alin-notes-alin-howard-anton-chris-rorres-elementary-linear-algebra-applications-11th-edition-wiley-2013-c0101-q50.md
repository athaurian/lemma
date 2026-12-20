---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q50"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch1sup"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 115)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 747, Answers to Exercises)"
has_diagram: false
---

## Problem

Find positive integers that satisfy

$$x + y + z = 9, \qquad x + 5y + 10z = 44.$$

## Hint

Eliminate $x$ to get one equation in $y$ and $z$, then test the positive integers that fit.

## Solution

Subtracting the first equation from the second gives

$$4y + 9z = 35.$$

Since $4y = 35 - 9z$ must be positive, $9z < 35$, so $z \le 3$. Reducing $4y = 35 - 9z$ modulo $4$ gives $z \equiv 3 \pmod 4$ (because $35 \equiv 3$ and $9 \equiv 1$), so the only possible value is $z = 3$. Then $4y = 8$, hence $y = 2$, and $x = 9 - 2 - 3 = 4$.

The positive integer solution is $x = 4$, $y = 2$, $z = 3$.

## Rubric Notes

Official answer key: $x = 4$, $y = 2$, $z = 3$.
