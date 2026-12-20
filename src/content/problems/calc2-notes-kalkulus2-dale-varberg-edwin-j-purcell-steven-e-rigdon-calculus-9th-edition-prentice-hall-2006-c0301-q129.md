---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q129"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.6, Problem Set 5.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps56"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q129.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 324)"
rubric_files: []
has_diagram: false
---

## Problem

Consider the triangle $T$ of Figure 21.

(a) Show that $\bar{y} = h/3$ (and thus that the centroid of a triangle is at the intersection of the medians).

(b) Find the volume of the solid obtained when $T$ is revolved around $y = k$ (Pappus's Theorem).

## Hint

For (a), integrate $y^2/2$ over $x$ with $y = h(1 - x/b)$. For (b), apply $V = 2\pi(k - \bar{y})A$ with $A = bh/2$.

## Solution

From Figure 21 the triangle $T$ has vertices $(0,0)$, $(b,0)$ and $(0,h)$, so the hypotenuse is $y = h\left(1 - \frac{x}{b}\right)$. Its area is $A = \frac{1}{2}bh$.

**(a)** The moment about the $x$-axis is

$$M_x = \frac{1}{2}\int_0^b y^2\,dx = \frac{1}{2}\int_0^b h^2\left(1 - \frac{x}{b}\right)^2dx = \frac{h^2}{2}\cdot\frac{b}{3} = \frac{bh^2}{6}.$$

Hence

$$\bar{y} = \frac{M_x}{A} = \frac{bh^2/6}{bh/2} = \frac{h}{3}.$$

The centroid is $\left(\frac{b}{3}, \frac{h}{3}\right)$, which is the average of the three vertices and is where the medians meet.

**(b)** The axis $y = k$ lies above the triangle, so the centroid travels a circle of radius $k - \bar{y} = k - \frac{h}{3}$. Pappus's Theorem gives

$$V = 2\pi\left(k - \frac{h}{3}\right)\frac{bh}{2} = \pi bh\left(k - \frac{h}{3}\right).$$

$$\boxed{V = \pi bh\left(k - \frac{h}{3}\right)}$$
