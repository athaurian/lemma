---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q175"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 23
question_label: "13.8 Exercise 23"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q175.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 727)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the volume of the solid bounded above by the plane $z = y$ and below by the paraboloid $z = x^2 + y^2$. *Hint:* In cylindrical coordinates the plane has equation $z = r\sin\theta$ and the paraboloid has equation $z = r^2$. Solve simultaneously to get the projection in the $xy$-plane.

## Hint

Following the hint, $r^2 = r\sin\theta$ gives $r = \sin\theta$, which is the projection region in the $xy$-plane.

## Solution

In cylindrical coordinates the solid is $r^2 \le z \le r\sin\theta$. The two surfaces meet where $r^2 = r\sin\theta$, that is, $r = \sin\theta$ (a circle of radius $\frac{1}{2}$ centered at $(0,\frac{1}{2})$), so $0 \le \theta \le \pi$ and $0 \le r \le \sin\theta$:

$$V = \int_0^{\pi}\int_0^{\sin\theta}\int_{r^2}^{r\sin\theta} r\,dz\,dr\,d\theta = \int_0^{\pi}\int_0^{\sin\theta} (r^2\sin\theta - r^3)\,dr\,d\theta.$$

The inner integral is $\frac{\sin^4\theta}{3} - \frac{\sin^4\theta}{4} = \frac{\sin^4\theta}{12}$, hence

$$V = \frac{1}{12}\int_0^{\pi}\sin^4\theta\,d\theta = \frac{1}{12}\cdot\frac{3\pi}{8} = \boxed{\frac{\pi}{32}}.$$
