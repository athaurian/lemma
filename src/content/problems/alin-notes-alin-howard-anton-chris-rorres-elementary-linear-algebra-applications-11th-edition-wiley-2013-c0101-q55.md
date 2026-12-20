---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q55"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch1sup"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q55.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 116)"
rubric_files: []
has_diagram: false
---

## Problem

How should the coefficients $a$, $b$, and $c$ be chosen so that the system

$$\begin{aligned} ax + by - 3z &= -3 \\ 2x - by + cz &= -1 \\ ax + 3y - cz &= -3 \end{aligned}$$

has the solution $x = 1$, $y = -1$, and $z = 2$?

## Hint

Substitute the given solution into all three equations. The result is a linear system for $a$, $b$, and $c$.

## Solution

Substituting $x = 1$, $y = -1$, $z = 2$ gives

$$\begin{aligned} a - b - 6 &= -3 \\ 2 + b + 2c &= -1 \\ a - 3 - 2c &= -3 \end{aligned}$$

that is,

$$\begin{aligned} a - b &= 3 \\ b + 2c &= -3 \\ a - 2c &= 0 \end{aligned}$$

The third equation gives $a = 2c$, and the first gives $b = 2c - 3$. Substituting into the second: $2c - 3 + 2c = -3$, so $4c = 0$ and $c = 0$. Then $a = 0$ and $b = -3$.

With $a = 0$, $b = -3$ and $c = 0$, the system is $-3y - 3z = -3$, $2x + 3y = -1$, $3y = -3$, and $(1, -1, 2)$ indeed satisfies it.
