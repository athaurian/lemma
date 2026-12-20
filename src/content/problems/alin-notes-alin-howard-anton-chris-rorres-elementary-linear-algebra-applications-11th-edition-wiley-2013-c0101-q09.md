---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 1.9 (Applications of Linear Systems)"
paper_slug: "alin-anton-11e-es19"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 109)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 747, Answers to Exercises)"
has_diagram: false
---
## Problem

In Exercises 9-12, write a balanced equation for the given chemical reaction.

$$\mathrm{C_3H_8} + \mathrm{O_2} \rightarrow \mathrm{CO_2} + \mathrm{H_2O} \quad \text{(propane combustion)}$$

## Hint

Introduce one unknown coefficient per molecule and equate the number of atoms of each element on the two sides.

## Solution

Write the reaction as

$$x_1\,\mathrm{C_3H_8} + x_2\,\mathrm{O_2} \rightarrow x_3\,\mathrm{CO_2} + x_4\,\mathrm{H_2O}.$$

Counting atoms gives

$$\begin{aligned} \text{C: } & 3x_1 = x_3 \\ \text{H: } & 8x_1 = 2x_4 \\ \text{O: } & 2x_2 = 2x_3 + x_4 \end{aligned}$$

With $x_1 = t$ we get $x_3 = 3t$, $x_4 = 4t$ and $2x_2 = 6t + 4t$, so $x_2 = 5t$. The smallest positive integer solution is $t = 1$:

$$\mathrm{C_3H_8} + 5\,\mathrm{O_2} \rightarrow 3\,\mathrm{CO_2} + 4\,\mathrm{H_2O}.$$

## Rubric Notes

Official answer key: $\mathrm{C_3H_8} + 5\mathrm{O_2} \rightarrow 3\mathrm{CO_2} + 4\mathrm{H_2O}$.
