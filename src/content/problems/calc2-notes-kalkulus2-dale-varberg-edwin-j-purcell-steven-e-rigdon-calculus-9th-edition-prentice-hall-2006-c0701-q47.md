---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q47"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 8
question_label: "13.5 Exercise 8"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q47.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 708)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-10, find the mass $m$ and center of mass $(\bar{x},\bar{y})$ of the lamina bounded by the given curves and with the indicated density.

$r=1+\cos\theta$; $\delta(r,\theta)=r$

## Hint

The cardioid is swept for $0\le\theta\le 2\pi$, and symmetry gives $\bar{y}=0$.

## Solution

$$m=\int_0^{2\pi}\int_0^{1+\cos\theta} r^2\,dr\,d\theta = \frac{1}{3}\int_0^{2\pi}(1+\cos\theta)^3\,d\theta = \frac{5\pi}{3}$$ By symmetry about the $x$-axis, $\bar{y}=0$. $$M_y=\int_0^{2\pi}\int_0^{1+\cos\theta} r^3\cos\theta\,dr\,d\theta = \frac{1}{4}\int_0^{2\pi}\cos\theta(1+\cos\theta)^4\,d\theta = \frac{7\pi}{4}$$ $$\bar{x}=\frac{7\pi/4}{5\pi/3}=\boxed{\frac{21}{20}}$$
