---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q375"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps103"
question_number: 54
question_label: "10.3 Exercise 54"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q375.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 538)"
rubric_files: []
has_diagram: false
---

## Problem

The ends of an elastic string with a knot at $K(x,y)$ are attached to a fixed point $A(a,b)$ and a point $P$ on the rim of a wheel of radius $r$ centered at $(0,0)$. As the wheel turns, $K$ traces a curve $C$. Find the equation for $C$. Assume that the string stays taut and stretches uniformly (i.e., $\alpha = |KP|/|AP|$ is constant).

## Hint

A taut string takes the shortest path between its ends, so $K$ lies on the segment $AP$, and uniform stretching keeps the ratio $|KP|/|AP| = \alpha$ fixed.

## Solution

Because the string is taut, the knot lies on the segment $AP$: any kink at $K$ would make the path longer and the knot would be pulled straight. Since the string stretches uniformly, the ratio

$$\frac{|KP|}{|AP|} = \alpha$$

is constant, so $K$ divides the segment from $P$ to $A$ in the ratio $\alpha : 1-\alpha$. Hence

$$K = (1-\alpha)P + \alpha A.$$

The point $P$ runs on the circle $x^2 + y^2 = r^2$ centered at the origin. The map $P \mapsto (1-\alpha)P + \alpha A$ is a homothety with center $A$ and ratio $1-\alpha$, so it sends that circle to the circle with center

$$(1-\alpha)(0,0) + \alpha(a,b) = (\alpha a, \alpha b)$$

and radius $(1-\alpha)r$. Therefore $C$ is the circle

$$(x - \alpha a)^2 + (y - \alpha b)^2 = (1-\alpha)^2 r^2.$$
