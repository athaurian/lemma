---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q321"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps102"
question_number: 77
question_label: "10.2 Exercise 77"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 531)"
rubric_files: []
has_diagram: false
---

## Problem

Using the same axes, draw the conics $y = \pm(ax^2 + 1)^{1/2}$ for $-2 \le x \le 2$ and $-2 \le y \le 2$ using $a = -2, -1, -0.5, -0.1, 0, 0.1, 0.5, 1$. Make a conjecture about how the shape of the figure depends on $a$.

## Hint

Squaring gives $y^2 - ax^2 = 1$. Separate the cases $a < 0$, $a = 0$, and $a > 0$.

## Solution

Squaring the equation gives

$$y^2 - ax^2 = 1.$$

- If $a < 0$, write $a = -k$ with $k > 0$: $y^2 + kx^2 = 1$, that is, $\frac{x^2}{1/k} + \frac{y^2}{1} = 1$. These are horizontal ellipses with vertical semi-axis $1$ and horizontal semi-axis $\frac{1}{\sqrt{|a|}}$, narrowing as $|a|$ grows.
- If $a = 0$, the equation is $y^2 = 1$, the two horizontal lines $y = \pm 1$.
- If $a > 0$, the equation is $\frac{y^2}{1} - \frac{x^2}{1/a} = 1$, vertical hyperbolas opening upward and downward, with asymptotes $y = \pm\sqrt{a}\,x$.

Conjecture: the family changes character with the sign of $a$. It is a family of ellipses for $a < 0$, degenerates into two parallel lines for $a = 0$, and becomes a family of hyperbolas for $a > 0$. The magnitude $|a|$ controls how quickly the curve bends away from the lines $y = \pm 1$: larger $|a|$ gives narrower ellipses and steeper hyperbolas. In the window $-2 \le x \le 2$, $-2 \le y \le 2$ only the corresponding portions of these curves are visible.
