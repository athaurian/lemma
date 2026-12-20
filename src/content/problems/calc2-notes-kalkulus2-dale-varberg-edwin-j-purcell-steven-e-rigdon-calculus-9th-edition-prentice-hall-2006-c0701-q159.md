---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q159"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 7
question_label: "13.8 Exercise 7"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q159.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 726)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 7-14, use cylindrical coordinates to find the indicated quantity.

Volume of the solid bounded by the paraboloid $z = x^2 + y^2$ and the plane $z = 4$

## Hint

The paraboloid meets $z = 4$ where $r^2 = 4$. Integrate $r$ over $0 \le r \le 2$ with $r^2 \le z \le 4$.

## Solution

In cylindrical coordinates the paraboloid is $z = r^2$ and the plane is $z = 4$, with $r^2 \le 4$, so $0 \le r \le 2$:

$$V = \int_0^{2\pi}\int_0^2\int_{r^2}^4 r\,dz\,dr\,d\theta = 2\pi\int_0^2 (4 - r^2)r\,dr = 2\pi\left[2r^2 - \frac{r^4}{4}\right]_0^2 = 2\pi(8 - 4) = \boxed{8\pi}.$$
