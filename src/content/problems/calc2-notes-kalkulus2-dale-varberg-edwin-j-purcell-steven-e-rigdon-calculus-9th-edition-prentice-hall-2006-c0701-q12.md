---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q12"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 12
question_label: "13.4 Exercise 12"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q12.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 703)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 7-12, find the area of the given region $S$ by calculating $\iint_S r\,dr\,d\theta$. Be sure to make a sketch of the region first.

$S$ is the region outside the circle $r=2$ and inside the lemniscate $r^2=9\cos 2\theta$.

## Hint

The lemniscate meets the circle where $\cos 2\theta=4/9$. Use symmetry among the four quadrants.

## Solution

The curves meet where $9\cos 2\theta=4$, that is $\cos 2\theta=4/9$. Let $\theta_1=\frac{1}{2}\arccos\frac{4}{9}$. By symmetry, $$A = 4\cdot\frac{1}{2}\int_0^{\theta_1}(9\cos 2\theta-4)\,d\theta = 2\left[\frac{9}{2}\sin 2\theta-4\theta\right]_0^{\theta_1}.$$ Since $\sin 2\theta_1=\sqrt{1-\frac{16}{81}}=\frac{\sqrt{65}}{9}$ and $2\theta_1=\arccos\frac{4}{9}$, $$A = 2\left[\frac{9}{2}\cdot\frac{\sqrt{65}}{9}-4\theta_1\right] = \boxed{\sqrt{65}-4\arccos\frac{4}{9}}$$
