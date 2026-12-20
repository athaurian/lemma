---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q08"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 8
question_label: "13.4 Exercise 8"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q08.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 703)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 7-12, find the area of the given region $S$ by calculating $\iint_S r\,dr\,d\theta$. Be sure to make a sketch of the region first.

$S$ is the smaller region bounded by $\theta=\pi/6$ and $r=4\sin\theta$.

## Hint

The circle $r=4\sin\theta$ is centered at $(0,2)$ with radius $2$. The smaller region lies between $\theta=0$ and $\theta=\pi/6$.

## Solution

The ray $\theta=\pi/6$ meets the circle at $r=4\sin(\pi/6)=2$. The smaller of the two regions bounded by the ray and the circle is swept for $0\le\theta\le\pi/6$: $$A = \frac{1}{2}\int_0^{\pi/6}(4\sin\theta)^2\,d\theta = 8\int_0^{\pi/6}\sin^2\theta\,d\theta = 8\left[\frac{\theta}{2}-\frac{\sin 2\theta}{4}\right]_0^{\pi/6} = 8\left(\frac{\pi}{12}-\frac{\sqrt{3}}{8}\right) = \boxed{\frac{2\pi}{3}-\sqrt{3}}$$
