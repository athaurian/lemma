---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q34"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 34
question_label: "13.4 Exercise 34"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q34.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 704)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the volume of the wedge cut from a tall right circular cylinder of radius $a$ by a plane through a diameter of its base and making an angle $\alpha$ $(0<\alpha<\pi/2)$ with the base (compare Problem 37, Section 5.2).

## Hint

Take the diameter as the $y$-axis and the base disk $x^2+y^2\le a^2$. The plane is $z=x\tan\alpha$, so the wedge is $0\le z\le x\tan\alpha$ over the half disk $x\ge 0$.

## Solution

Let the base be the disk $x^2+y^2\le a^2$ and let the plane be $z=x\tan\alpha$, so the wedge lies over the half disk $x\ge 0$ with $0\le z\le x\tan\alpha$. In polar coordinates $x=r\cos\theta$ and $-\pi/2\le\theta\le\pi/2$: $$V = \int_{-\pi/2}^{\pi/2}\int_0^a (r\cos\theta\tan\alpha)\,r\,dr\,d\theta = \tan\alpha\cdot\left[\sin\theta\right]_{-\pi/2}^{\pi/2}\cdot\frac{a^3}{3} = \boxed{\frac{2a^3}{3}\tan\alpha}$$
