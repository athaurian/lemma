---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q085"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.5, Problem Set 5.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps55"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q085.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 316)"
rubric_files: []
has_diagram: false
---

## Problem

A bucket weighing 100 pounds is filled with sand weighing 500 pounds. A crane lifts the bucket from the ground to a point 80 feet in the air at a rate of 2 feet per second, but sand simultaneously leaks out through a hole at 3 pounds per second. Neglecting friction and the weight of the cable, determine how much work is done. Hint: Begin by estimating $\Delta W$, the work required to lift the bucket from $y$ to $y + \Delta y$.

## Hint

The trip takes 40 seconds. At height $y$ the time elapsed is $y/2$ seconds, so the sand lost is $\frac{3y}{2}$ pounds.

## Solution

At height $y$ feet the time elapsed is $t = y/2$ seconds, and the sand remaining weighs $500-\frac{3y}{2}$ pounds. Adding the 100-pound bucket, the total weight is

$$F(y) = 600-\frac{3y}{2}.$$

The work is

$$W = \int_0^{80}\left(600-\frac{3y}{2}\right)dy = 48{,}000-\frac{3}{2}\cdot\frac{80^2}{2} = 48{,}000-4800 = 43{,}200\ \text{ft-lb}.$$

\boxed{43{,}200\ \text{ft-lb}}
