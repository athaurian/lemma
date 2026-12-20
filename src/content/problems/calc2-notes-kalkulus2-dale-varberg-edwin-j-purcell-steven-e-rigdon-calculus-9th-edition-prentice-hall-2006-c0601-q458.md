---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q458"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps124"
question_number: 30
question_label: "12.4 Exercise 30"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 650 / book p. 641)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Plot the graph of $f(x,y) = \sin x+\sin y-\sin(x+y)$ on $0 \le x \le 2\pi$, $0 \le y \le 2\pi$. Also draw the gradient field to see if your conjecture in Problem 29 (a) holds up.

## Hint

Locate the critical points from $\cos x = \cos(x+y)$ and $\cos y = \cos(x+y)$ and compare with the hilltops of the contour plot.

## Solution

The gradient field is

$$\nabla f = \left(\cos x-\cos(x+y),\ \cos y-\cos(x+y)\right).$$

It is perpendicular to the level curves of $f$, points uphill on the graph, and vanishes at the critical points. Setting both components equal to zero gives $\cos x = \cos y = \cos(x+y)$. Inside the square the stationary points are $\left(\tfrac{2\pi}{3},\tfrac{2\pi}{3}\right)$ and $\left(\tfrac{4\pi}{3},\tfrac{4\pi}{3}\right)$, plus the corner-like points where $x = y = 0$ or $2\pi$ and where $x+y = 2\pi$ with $x = 0$ or $y = 0$. At $\left(\tfrac{2\pi}{3},\tfrac{2\pi}{3}\right)$, $f = 2\cdot\tfrac{\sqrt{3}}{2}+\tfrac{\sqrt{3}}{2} > 0$, a maximum. At $\left(\tfrac{4\pi}{3},\tfrac{4\pi}{3}\right)$, $f$ is negative, a minimum. Comparing with the plot confirms the conjecture of Problem 29: gradient arrows point from level curves toward higher values, uphill on the surface.
