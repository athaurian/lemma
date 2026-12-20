---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q294
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.3
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps33
question_number: 43
question_label: '43'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 175 / book p. 166)
has_diagram: false
---

## Problem

Consider $f(x) = Ax^2 + Bx + C$ with $A > 0$. Show that $f(x) \ge 0$ for all $x$ if and only if $B^2 - 4AC \le 0$.

## Hint

Complete the square: $f(x) = A\left(x + \frac{B}{2A}\right)^2 + \frac{4AC - B^2}{4A}$.

## Solution

Complete the square (valid since $A \neq 0$):

$$f(x) = A\left(x + \frac{B}{2A}\right)^2 + \frac{4AC - B^2}{4A}.$$

Since $A > 0$, the squared term is $\ge 0$ and the minimum of $f$ is attained at $x = -\frac{B}{2A}$, where

$$f\left(-\frac{B}{2A}\right) = \frac{4AC - B^2}{4A}.$$

**If $B^2 - 4AC \le 0$:** then $4AC - B^2 \ge 0$, so every value of $f$ is

$$f(x) = A\left(x + \frac{B}{2A}\right)^2 + \frac{4AC - B^2}{4A} \ge 0.$$

**If $f(x) \ge 0$ for all $x$:** in particular the minimum value $\frac{4AC - B^2}{4A}$ must be $\ge 0$. Since $4A > 0$, this gives $4AC - B^2 \ge 0$, i.e. $B^2 - 4AC \le 0$.

The two implications together give the equivalence. (Equivalently: the quadratic formula gives real roots exactly when $B^2 - 4AC \ge 0$, and when there are two real roots the parabola dips below the axis between them.) $\blacksquare$
