---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q31"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 31
question_label: "13.4 Exercise 31"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q31.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 704)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The centers of two spheres of radius $a$ are $2b$ units apart with $b\le a$. Find the volume of their intersection in terms of $d=a-b$.

## Hint

Slice perpendicular to the line of centers. Over the overlap of the two disks the cross-section is a disk of radius $\sqrt{a^2-x^2}$, where $x$ runs from $-b$ to $b$ measured from the midpoint.

## Solution

Place the centers at $(\pm b,0,0)$. A point $(x,0,0)$ lies in both spheres exactly when $|x+b|\le a$ and $|x-b|\le a$, that is when $|x|\le a-b=d$. At such $x$ the two spheres cut disks whose smaller radius is $\sqrt{a^2-(|x|+b)^2}$ (for $x\ge 0$ the binding sphere is the left one, at $-b$). Hence
$$V = \int_{-d}^{d}\pi\left(a^2-(|x|+b)^2\right)dx = 2\pi\int_0^d\left(a^2-b^2-2bx-x^2\right)dx.$$
Since $a^2-b^2=d(a+b)=d(2a-d)$ and $b=a-d$,
$$V = 2\pi\left[(2a-d)d^2-(a-d)d^2-\frac{d^3}{3}\right] = 2\pi d^2\left(a-\frac{d}{3}\right) = \boxed{\frac{2\pi d^2}{3}(3a-d)}$$
