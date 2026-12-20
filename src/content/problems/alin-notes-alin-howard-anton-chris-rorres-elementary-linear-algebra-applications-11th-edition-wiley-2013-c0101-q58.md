---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q58"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch1sup"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 116)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 747, Answers to Exercises)"
has_diagram: false
---

## Problem

Find values of $a$, $b$, and $c$ such that the graph of the polynomial $p(x) = ax^2 + bx + c$ passes through the points $(1, 2)$, $(-1, 6)$, and $(2, 3)$.

## Hint

Each point gives one linear equation in $a$, $b$ and $c$. Subtract the equations for $(1, 2)$ and $(-1, 6)$ to isolate $b$.

## Solution

Substituting the three points into $p(x) = ax^2 + bx + c$ gives

$$\begin{aligned} a + b + c &= 2 \\ a - b + c &= 6 \\ 4a + 2b + c &= 3 \end{aligned}$$

Subtracting the second equation from the first gives $2b = -4$, so $b = -2$. Then $a + c = 4$ from the first equation, and the third equation becomes $4a + c = 3 + 4 = 7$. Subtracting $a + c = 4$ gives $3a = 3$, so $a = 1$ and $c = 3$.

The polynomial is $p(x) = x^2 - 2x + 3$.

## Rubric Notes

Official answer key: $a = 1$, $b = -2$, $c = 3$.
