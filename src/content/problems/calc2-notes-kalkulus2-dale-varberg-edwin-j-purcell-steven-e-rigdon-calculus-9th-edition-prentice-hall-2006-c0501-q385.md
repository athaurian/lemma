---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q385"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps103"
question_number: 64
question_label: "10.3 Exercise 64"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: "null"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 538)"
rubric_files: []
has_diagram: false
---

## Problem

Use the result of Problem 63 to convince yourself that the graph of the general second-degree equation will be

(a) a parabola if $B^2 - 4AC = 0$.

(b) an ellipse if $B^2 - 4AC < 0$.

(c) a hyperbola if $B^2 - 4AC > 0$.

or limiting forms of the above conics.

## Hint

Rotate first to remove the cross term, then complete squares in the rotated equation.

## Solution

If $B \neq 0$, rotate through the angle $\theta$ with $\cot 2\theta = \frac{A-C}{B}$. Then $b = 0$ and the equation becomes

$$au^2 + cv^2 + du + ev + f = 0,$$

with $b^2 - 4ac = -4ac = B^2 - 4AC$ by Problem 63.

(a) If $B^2 - 4AC = 0$, then $ac = 0$, so one coefficient is zero, say $a = 0$ and $c \neq 0$. The equation is $cv^2 + du + ev + f = 0$. If $d \neq 0$, solve for $u$:

$$u = -\frac{cv^2 + ev + f}{d},$$

which is a parabola. If $d = 0$, then $cv^2 + ev + f = 0$ gives two parallel lines, one line, or no graph, all limiting forms.

(b) If $B^2 - 4AC < 0$, then $ac > 0$, so $a$ and $c$ have the same sign. Completing squares,

$$a\left(u + \frac{d}{2a}\right)^2 + c\left(v + \frac{e}{2c}\right)^2 = g.$$

If $g$ has the same sign as $a$, this is an ellipse (a circle when $a = c$). If $g = 0$, it is a single point, and if $g$ has the opposite sign, there is no graph.

(c) If $B^2 - 4AC > 0$, then $ac < 0$, so $a$ and $c$ have opposite signs. The completed equation has the form

$$a\left(u + \frac{d}{2a}\right)^2 + c\left(v + \frac{e}{2c}\right)^2 = g.$$

If $g \neq 0$, this is a hyperbola. If $g = 0$, it is a pair of intersecting lines.

When $B = 0$ there is no rotation to make, and the same discussion applies directly with $b = 0$.
