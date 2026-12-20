---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q124"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 20
question_label: "13.7 Exercise 20"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 721)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-20, sketch the solid $S$. Then write an iterated integral for

$$\iiint_S f(x,y,z)\,dV$$

$S$ is the smaller region bounded by the cylinder $x^2+y^2-2y=0$ and the planes $x-y=0$, $z=0$, and $z=3$.

## Hint

The cylinder is $r=2\sin\theta$ and $x=y$ is $\theta=\pi/4$. The smaller piece of the disk lies in $0\le\theta\le\pi/4$.

## Solution

The cylinder is $x^2+(y-1)^2=1$, that is $r=2\sin\theta$ for $0\le\theta\le\pi$. The plane $x=y$ is the ray $\theta=\pi/4$, and it cuts the disk into two pieces: the smaller one is $0\le\theta\le\pi/4$ (the piece containing the point $(1,0)$, since the center $(0,1)$ lies in the larger piece). With $z$ between $0$ and $3$ and $dV=r\,dz\,dr\,d\theta$, $$\iiint_S f\,dV = \boxed{\int_0^{\pi/4}\int_0^{2\sin\theta}\int_0^{3} f(r\cos\theta,r\sin\theta,z)\,r\,dz\,dr\,d\theta}$$
