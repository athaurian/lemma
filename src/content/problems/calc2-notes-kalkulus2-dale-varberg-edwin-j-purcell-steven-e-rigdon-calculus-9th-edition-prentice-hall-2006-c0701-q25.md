---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q25"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 25
question_label: "13.4 Exercise 25"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q25.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 704)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 19-26, evaluate by using polar coordinates. Sketch the region of integration first.

$$\int_0^1\int_0^{1} x^2\,dy\,dx$$

## Hint

The square is not a polar rectangle. Split it at $\theta=\pi/4$: on the first piece $r$ runs to $\sec\theta$, on the second to $\csc\theta$.

## Solution

The region is the unit square $0\le x\le 1$, $0\le y\le 1$, with $x^2=r^2\cos^2\theta$. The line $\theta=\pi/4$ splits it into two polar regions: for $0\le\theta\le\pi/4$ the boundary is $x=1$, that is $r=\sec\theta$, and for $\pi/4\le\theta\le\pi/2$ it is $y=1$, that is $r=\csc\theta$. Therefore $$\int_0^1\int_0^{1} x^2\,dy\,dx = \int_0^{\pi/4}\int_0^{\sec\theta} r^3\cos^2\theta\,dr\,d\theta + \int_{\pi/4}^{\pi/2}\int_0^{\csc\theta} r^3\cos^2\theta\,dr\,d\theta$$ $$= \frac{1}{4}\int_0^{\pi/4}\sec^2\theta\,d\theta + \frac{1}{4}\int_{\pi/4}^{\pi/2}\cot^2\theta\csc^2\theta\,d\theta = \frac{1}{4}+\frac{1}{4}\cdot\frac{1}{3} = \boxed{\frac{1}{3}}$$
