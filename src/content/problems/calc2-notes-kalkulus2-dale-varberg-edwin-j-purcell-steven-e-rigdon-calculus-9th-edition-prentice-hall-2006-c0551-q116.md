---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q116"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps107"
question_number: 24
question_label: "10.7 Exercise 24"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q116.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 560)"
rubric_files: []
has_diagram: false
---

## Problem

24. Find all points on the cardioid $r = a(1 + \cos\theta)$ where the tangent line is

(a) horizontal, and (b) vertical.

## Hint

Use the numerator and denominator of $\dfrac{dy}{dx} = \dfrac{r'\sin\theta + r\cos\theta}{r'\cos\theta - r\sin\theta}$ and set each to zero.

## Solution

Here $r = a(1 + \cos\theta)$ and $r' = -a\sin\theta$, so

$$r'\sin\theta + r\cos\theta = a(\cos\theta + \cos 2\theta), \qquad r'\cos\theta - r\sin\theta = -a\sin\theta(1 + 2\cos\theta).$$

(a) Horizontal tangents: $\cos\theta + \cos 2\theta = 0$, that is, $(2\cos\theta - 1)(\cos\theta + 1) = 0$. For $\cos\theta = 1/2$ ($\theta = \pm\pi/3$), $r = 3a/2$, giving $\left(\frac{3a}{4}, \pm\frac{3\sqrt3 a}{4}\right)$. At $\cos\theta = -1$ the point is the cusp $(0, 0)$, where the tangent is also horizontal.

(b) Vertical tangents: $\sin\theta(1 + 2\cos\theta) = 0$. For $\sin\theta = 0$ and $\theta = 0$, $r = 2a$, giving $(2a, 0)$. For $\cos\theta = -1/2$ ($\theta = \pm 2\pi/3$), $r = a/2$, giving $\left(-\frac{a}{4}, \pm\frac{\sqrt3 a}{4}\right)$.