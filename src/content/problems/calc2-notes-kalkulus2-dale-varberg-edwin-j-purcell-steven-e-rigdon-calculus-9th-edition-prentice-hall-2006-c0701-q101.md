---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q101"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 16
question_label: "13.6 Exercise 16"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 713)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Exercise 16 prints no y-range, so the surface area is unbounded as stated. The file gives the general formula for a strip of width w and notes the ambiguity."
---

## Problem

In Problems 1-17, find the area of the indicated surface. Make a sketch in each case.

The part of $z=9-x^2$ above the $xy$-plane with $0\le x\le 20$

## Hint

Above the $xy$-plane means $9-x^2\ge 0$, so $0\le x\le 3$. The surface is a cylinder over the $y$-axis, so the printed statement needs a $y$-range to have finite area.

## Solution

Since $z=9-x^2\ge 0$ forces $0\le x\le 3$, the printed bound $x\le 20$ is inactive and the surface is the parabolic cylinder over the strip $0\le x\le 3$. No limits on $y$ are printed, so as stated the area is unbounded: $$\int_0^3\int_{-\infty}^{\infty}\sqrt{1+4x^2}\,dy\,dx = \infty.$$ For a strip $y_0\le y\le y_1$ of width $w=y_1-y_0$ the area is $$A = w\int_0^3\sqrt{1+4x^2}\,dx = w\left[\frac{x}{2}\sqrt{1+4x^2}+\frac{1}{4}\operatorname{arsinh}(2x)\right]_0^3 = w\left(\frac{3\sqrt{37}}{2}+\frac{\operatorname{arsinh}6}{4}\right).$$
