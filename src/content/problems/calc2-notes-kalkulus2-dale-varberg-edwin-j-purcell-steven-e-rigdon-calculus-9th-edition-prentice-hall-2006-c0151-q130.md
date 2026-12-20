---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q130
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-sample
question_number: 44
question_label: '44'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q130.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 158 / book p. 149)
has_diagram: false
---

## Problem

Let $xy^2+2y(x+2)^2+2=0$.

(a) If $x$ changes from $-2.00$ to $-2.01$ and $y>0$, approximately how much does $y$ change?
(b) If $x$ changes from $-2.00$ to $-2.01$ and $y<0$, approximately how much does $y$ change?

## Hint

At $x=-2$ the equation reduces to $-2y^2+2=0$, so $y=\pm 1$. Find $dy/dx$ implicitly, then use $dy=y'\,dx$ with $dx=-0.01$ for each sign of $y$.

## Solution

At $x=-2$:

$$(-2)y^2+2y\cdot 0+2=0\ \Longrightarrow\ y^2=1\ \Longrightarrow\ y=\pm 1 .$$

Differentiate implicitly with respect to $x$:

$$y^2+2xyy'+2y'(x+2)^2+4y(x+2)=0,$$

so

$$y'=\frac{-y^2-4y(x+2)}{2xy+2(x+2)^2}.$$

At $x=-2$: $y'=\dfrac{-y^2}{2xy}=\dfrac{-y^2}{-4y}=\dfrac{y}{4}$.

**(a)** $y=1$: $y'=\dfrac{1}{4}$, $dx=-0.01$, so $dy=\dfrac{1}{4}(-0.01)=\boxed{-0.0025}$.

**(b)** $y=-1$: $y'=-\dfrac{1}{4}$, $dx=-0.01$, so $dy=\left(-\dfrac{1}{4}\right)(-0.01)=\boxed{+0.0025}$.
