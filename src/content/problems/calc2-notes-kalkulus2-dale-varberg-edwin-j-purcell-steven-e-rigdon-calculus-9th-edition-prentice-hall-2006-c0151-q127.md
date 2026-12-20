---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q127
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-sample
question_number: 41
question_label: '41'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q127.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 158 / book p. 149)
has_diagram: false
---

## Problem

Find $dy/dx$ in each case.

- (a) $(x-1)^2+y^2=5$
- (b) $xy^2+yx^2=1$
- (c) $x^3+y^3=x^3y^3$
- (d) $x\sin(xy)=x^2+1$
- (e) $x\tan(xy)=2$

## Hint

Differentiate both sides with respect to $x$, remembering that $y$ is a function of $x$ (chain rule), then solve algebraically for $dy/dx$.

## Solution

In each part differentiate both sides with respect to $x$ and solve for $y'=dy/dx$.

**(a)** $2(x-1)+2yy'=0$, so

$$\boxed{y'=\frac{1-x}{y}}.$$

**(b)** $y^2+2xyy'+2xy+x^2y'=0$, so

$$y'(2xy+x^2)=-(y^2+2xy)\ \Longrightarrow\ \boxed{y'=-\frac{y^2+2xy}{x^2+2xy}}.$$

**(c)** $3x^2+3y^2y'=3x^2y^3+3x^3y^2y'$, so

$$y'(3y^2-3x^3y^2)=3x^2y^3-3x^2\ \Longrightarrow\ \boxed{y'=\frac{x^2(y^3-1)}{y^2(1-x^3)}}.$$

**(d)** Differentiating $x\sin(xy)=x^2+1$:

$$\sin(xy)+x\cos(xy)\,(y+xy')=2x,$$

so

$$y+xy'=\frac{2x-\sin(xy)}{x\cos(xy)}\ \Longrightarrow\ \boxed{y'=\frac{2x-\sin(xy)-xy\cos(xy)}{x^2\cos(xy)}}.$$

**(e)** Differentiating $x\tan(xy)=2$:

$$\tan(xy)+x\sec^2(xy)\,(y+xy')=0,$$

so

$$y+xy'=-\frac{\tan(xy)}{x\sec^2(xy)}\ \Longrightarrow\ \boxed{y'=-\frac{\tan(xy)+xy\sec^2(xy)}{x^2\sec^2(xy)}}.$$
