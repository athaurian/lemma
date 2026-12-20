---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q156"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 4
question_label: "13.8 Exercise 4"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q156.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 726)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-6, evaluate the integral which is given in cylindrical or spherical coordinates, and describe the region $R$ of integration.

$$\int_0^{\pi}\int_0^{\sin\theta}\int_0^2 r\,dz\,dr\,d\theta$$

## Hint

The inner integrals give the area in polar coordinates of the disk bounded by $r = \sin\theta$, and the $z$-integral contributes a height of $2$.

## Solution

$$\int_0^{\pi}\int_0^{\sin\theta}\int_0^2 r\,dz\,dr\,d\theta = 2\int_0^{\pi}\int_0^{\sin\theta} r\,dr\,d\theta = 2\int_0^{\pi}\frac{\sin^2\theta}{2}\,d\theta = \int_0^{\pi}\sin^2\theta\,d\theta = \boxed{\frac{\pi}{2}}.$$

The curve $r = \sin\theta$ is the circle $x^2 + y^2 = y$, that is, $(x)^2 + (y - \frac{1}{2})^2 = \frac{1}{4}$. So $R$ is the solid cylinder over that disk of radius $\frac{1}{2}$ (area $\pi/4$) with $0 \le z \le 2$, and the integral is its volume $\frac{\pi}{4}\cdot 2 = \frac{\pi}{2}$.
