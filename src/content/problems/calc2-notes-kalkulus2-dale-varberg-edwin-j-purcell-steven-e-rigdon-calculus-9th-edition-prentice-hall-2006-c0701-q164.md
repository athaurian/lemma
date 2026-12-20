---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q164"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 12
question_label: "13.8 Exercise 12"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q164.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 726)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 7-14, use cylindrical coordinates to find the indicated quantity.

Volume of the solid under the surface $z = xy$, above the $xy$-plane, and within the cylinder $x^2 + y^2 = 2x$

## Hint

The cylinder is $r = 2\cos\theta$ with $-\pi/2 \le \theta \le \pi/2$. Where is $xy \ge 0$?

## Solution

In cylindrical coordinates the cylinder is $r = 2\cos\theta$ (with $\cos\theta \ge 0$) and $z = xy = r^2\cos\theta\sin\theta$.

Over the whole disk the signed integral is

$$\int_{-\pi/2}^{\pi/2}\int_0^{2\cos\theta} r^3\cos\theta\sin\theta\,dr\,d\theta = 4\int_{-\pi/2}^{\pi/2}\cos^5\theta\sin\theta\,d\theta = 0$$

because the integrand is odd in $\theta$. But the solid that lies above the $xy$-plane and below $z = xy$ exists only where $xy \ge 0$, that is, for $0 \le \theta \le \pi/2$ (the half of the disk with $y \ge 0$). Its volume is

$$V = \int_0^{\pi/2}\int_0^{2\cos\theta} r^3\cos\theta\sin\theta\,dr\,d\theta = 4\int_0^{\pi/2}\cos^5\theta\sin\theta\,d\theta = \boxed{\frac{2}{3}}.$$
