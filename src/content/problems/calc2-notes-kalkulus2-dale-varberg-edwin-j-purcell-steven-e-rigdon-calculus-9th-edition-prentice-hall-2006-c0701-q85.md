---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q85"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 10
question_label: "13.6 Exercise 10"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q85.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 713)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-17, find the area of the indicated surface. Make a sketch in each case.

The part of the sphere $x^2+y^2+z^2=a^2$ inside the elliptic cylinder $b^2x^2+a^2y^2=a^2b^2$, where $0<b\le a$

## Hint

The ellipse is $x^2/a^2+y^2/b^2\le 1$. In polar coordinates its boundary is $r^2(b^2\cos^2\theta+a^2\sin^2\theta)=a^2b^2$. Integrate $\frac{a}{\sqrt{a^2-r^2}}r\,dr$ and double.

## Solution

The cylinder cuts out the ellipse $\frac{x^2}{a^2}+\frac{y^2}{b^2}\le 1$, whose polar equation is $r^2=\frac{a^2b^2}{b^2\cos^2\theta+a^2\sin^2\theta}$. Doubling for both caps of the sphere, $$A = 2\int_0^{2\pi}\int_0^{R(\theta)}\frac{a\,r\,dr\,d\theta}{\sqrt{a^2-r^2}} = 2a\int_0^{2\pi}\left[a-\sqrt{a^2-R^2(\theta)}\right]d\theta.$$ Since $R^2=a^2b^2/(b^2\cos^2\theta+a^2\sin^2\theta)$, $$\sqrt{a^2-R^2} = \frac{a\sqrt{a^2-b^2}|\sin\theta|}{\sqrt{b^2\cos^2\theta+a^2\sin^2\theta}},$$ and with $u=\cos\theta$, $$\int_0^{2\pi}\frac{|\sin\theta|\,d\theta}{\sqrt{b^2\cos^2\theta+a^2\sin^2\theta}} = \frac{4}{\sqrt{a^2-b^2}}\arcsin\frac{\sqrt{a^2-b^2}}{a}.$$ Hence $$A = 4\pi a^2 - 8a^2\arcsin\frac{\sqrt{a^2-b^2}}{a} = \boxed{4a^2\left(\pi-2\arcsin\frac{\sqrt{a^2-b^2}}{a}\right)}$$
