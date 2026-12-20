---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q387"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps122"
question_number: 44
question_label: "12.2 Exercise 44"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 637 / book p. 628)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $A(x,y)$ be the area of a nondegenerate rectangle of dimensions $x$ and $y$, the rectangle being inside a circle of radius 10. Determine the domain and range for this function.

## Hint

For a rectangle inscribed in a circle of radius 10, the diagonal is at most 20, so $x^2+y^2 \le 400$ with $x,y > 0$.

## Solution

The rectangle has diagonal $\sqrt{x^2+y^2}$, which must be at most the diameter $20$, and the dimensions are positive:

$$\text{domain} = \{(x,y): x>0,\ y>0,\ x^2+y^2 \le 100\}.$$

For the range, $A = xy$ and $x^2+y^2 \le 100$ gives, by AM-GM,

$$xy \le \frac{x^2+y^2}{2} \le 50,$$

with equality at $x = y = \sqrt{50}$. Every value between $0$ and $50$ occurs, so

$$\text{range} = (0, 50].$$

(The problem says the rectangle is inside a circle of radius 10, so its diagonal is at most 20. If one reads "inside" as inscribed with the circle of radius 10, the constraint is $x^2+y^2 \le 400$ and the range would be $(0,200]$.)
