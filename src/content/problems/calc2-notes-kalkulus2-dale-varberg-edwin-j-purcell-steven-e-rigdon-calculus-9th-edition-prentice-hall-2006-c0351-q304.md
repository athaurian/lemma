---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q304
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.7'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps67
question_number: 4
question_label: '4'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 372 / book p. 363)
has_diagram: false
---

## Problem

In Problems 1-4, a slope field is given for a differential equation of the form $y' = f(x,y)$. Use the slope field to sketch the solution that satisfies the given initial condition. In each case, find $\lim_{x\to\infty} y(x)$ and approximate $y(2)$.

4. $y(1) = 3$

Figure description: The slope field on $0 \le x \le 3$, $0 \le y \le 20$ is flat on the $y$-axis and steepens with both $x$ and $y$.

## Hint

At fixed $y$ the slope grows with $x$, and at fixed $x$ it grows with $y$, which suggests a product $f(x,y) = kxy$. The slope at $(1,1)$ is about $1$.

## Solution

Reading the field, the slope vanishes on the $y$-axis and grows in proportion to $x$ along a horizontal line and in proportion to $y$ along a vertical line, with slope $1$ at $(1,1)$. Hence
$$y' = xy.$$
Separating variables, $\frac{dy}{y} = x\,dx$, so $\ln|y| = \frac{x^2}{2}+C$ and $y = Ke^{x^2/2}$. The initial condition $y(1) = 3$ gives $K = 3e^{-1/2}$, so
$$y(x) = 3e^{(x^2-1)/2}.$$
As $x \to \infty$, $y \to \infty$, so $\lim_{x\to\infty} y(x) = \infty$. At $x = 2$,
$$y(2) = 3e^{3/2} \approx 13.45.$$
