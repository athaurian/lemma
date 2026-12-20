---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q728"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 28
question_label: "8.1 Exercise 28"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q728.py
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 437)"
rubric_files: []
has_diagram: true
has_illegible: false
---
## Problem

In Figure 3, $CD=DE=DF=t$. Find each limit.

(a) $\lim_{t\to 0^+} y$ (b) $\lim_{t\to 0^+} x$

![Circle centered at O with D(1,0), F(1,t), C(1-t,0), E on the circle, B(0,y) on the y-axis and A(x,0) on the x-axis](/diagrams/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q728-fig1.svg)

## Hint

With the unit circle centered at $O$, express $E$, $C$, and $F$ in terms of $t$, then find the intercepts of the lines $CE$ and $EF$.

## Solution

The circle is the unit circle centered at the origin, and $D=(1,0)$. Since $CD=t$ and $DF=t$,

$$C=(1-t,0),\qquad F=(1,t).$$

Because $DE=t$ and $E=(\cos\theta,\sin\theta)$ lies on the unit circle,

$$(\cos\theta-1)^2+\sin^2\theta=t^2\ \Longrightarrow\ 2-2\cos\theta=t^2\ \Longrightarrow\ \cos\theta=1-\frac{t^2}{2},$$

so $\sin\theta=\sqrt{1-\left(1-\frac{t^2}{2}\right)^2}=t\sqrt{1-\frac{t^2}{4}}$ and

$$E=\left(1-\frac{t^2}{2},\ t\sqrt{1-\frac{t^2}{4}}\right)$$

(the upper intersection with the circle).

(a) The line through $C$ and $E$ has slope

$$m=\frac{t\sqrt{1-t^2/4}}{1-\frac{t^2}{2}-(1-t)}=\frac{\sqrt{1-t^2/4}}{1-\frac{t}{2}},$$

so its $y$-intercept is

$$y=-m(1-t)=-\frac{(1-t)\sqrt{1-t^2/4}}{1-\frac{t}{2}}\ \longrightarrow\ -\frac{1\cdot 1}{1}=-1.$$

(b) The line through $E$ and $F$ has slope

$$k=\frac{t-t\sqrt{1-t^2/4}}{\frac{t^2}{2}}=\frac{2\left(1-\sqrt{1-t^2/4}\right)}{t},$$

so its $x$-intercept is

$$x=1-\frac{t}{k}=1-\frac{t^2}{2\left(1-\sqrt{1-t^2/4}\right)}=1-2\left(1+\sqrt{1-\frac{t^2}{4}}\right)=-1-2\sqrt{1-\frac{t^2}{4}}\ \longrightarrow\ -3,$$

where the rationalization $\frac{1}{1-\sqrt{1-t^2/4}}=\frac{1+\sqrt{1-t^2/4}}{t^2/4}$ was used.

$$\boxed{(a)\ -1\qquad (b)\ -3}$$