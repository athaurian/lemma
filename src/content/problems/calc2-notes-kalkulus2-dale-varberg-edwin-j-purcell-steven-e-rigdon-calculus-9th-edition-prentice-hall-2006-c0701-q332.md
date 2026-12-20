---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q332"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 31
question_label: "14.2 Exercise 31"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q332.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 750)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use a line integral to find the area of that part of the cylinder $x^2 + y^2 = ay$ inside the sphere $x^2 + y^2 + z^2 = a^2$ (compare with Problem 12, Section 13.6). Hint: Use polar coordinates where $ds = [r^2 + (dr/d\theta)^2]^{1/2}\,d\theta$.

## Hint

On the cylinder, $r = a\sin\theta$ in polar coordinates, so $dr/d\theta = a\cos\theta$ and $ds = a\,d\theta$. Since $x^2+y^2 = r^2$, the sphere gives $|z| \le \sqrt{a^2-r^2} = a|\cos\theta|$.

## Solution

In polar coordinates the cylinder is $r = a\sin\theta$, $0 \le \theta \le \pi$. Then $dr/d\theta = a\cos\theta$ and
$$ds = \sqrt{r^2 + (dr/d\theta)^2}\,d\theta = \sqrt{a^2\sin^2\theta + a^2\cos^2\theta}\,d\theta = a\,d\theta.$$
On the cylinder $x^2+y^2 = r^2$, so the sphere gives $|z| \le \sqrt{a^2-r^2} = a|\cos\theta|$. Hence
$$A = \int_0^{\pi} 2a|\cos\theta|\cdot a\,d\theta = 2a^2\left(\int_0^{\pi/2}\cos\theta\,d\theta - \int_{\pi/2}^{\pi}\cos\theta\,d\theta\right) = 2a^2(1+1) = \boxed{4a^2}$$
