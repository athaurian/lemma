---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q235"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 35
question_label: "7.4 Exercise 35"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q235.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 412)"
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 413)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Starting at $(a,0)$, an object is pulled along by a string of length $a$ with the pulling end moving along the positive $y$-axis (Figure 9). The path of the object is a curve called a **tractrix** and has the property that the string is always tangent to the curve. Set up a differential equation for the curve and solve it.

## Hint

If the object is at $(x,y)$ and the pulling end at $(0,Y)$, then $x^{2}+(Y-y)^{2} = a^{2}$ and the slope of the string, $(Y-y)/(0-x)$, is the slope of the path.

## Solution

Let $P(x,y)$ be the object, with $x > 0$, and let $Q(0,Y)$ be the pulling end of the string on the positive $y$-axis. The string has length $a$, so

$$x^{2}+(Y-y)^{2} = a^{2} \quad\Rightarrow\quad Y-y = \sqrt{a^{2}-x^{2}}.$$

The string is tangent to the path at $P$, so the slope of the path equals the slope of $PQ$:

$$\frac{dy}{dx} = \frac{Y-y}{0-x} = -\frac{\sqrt{a^{2}-x^{2}}}{x}, \qquad y(a) = 0.$$

This is the required differential equation. Separate the variables:

$$y = -\int\frac{\sqrt{a^{2}-x^{2}}}{x}\,dx.$$

Substitute $x = a\sin\theta$, $dx = a\cos\theta\,d\theta$:

$$\int\frac{\sqrt{a^{2}-x^{2}}}{x}\,dx = \int\frac{a\cos\theta\cdot a\cos\theta}{a\sin\theta}\,d\theta = a\int\left(\csc\theta-\sin\theta\right)d\theta = a\ln\left|\tan\frac{\theta}{2}\right|+a\cos\theta.$$

Since $\tan\frac{\theta}{2} = \frac{1-\cos\theta}{\sin\theta} = \frac{x}{a+\sqrt{a^{2}-x^{2}}}$ and $\cos\theta = \frac{\sqrt{a^{2}-x^{2}}}{a}$,

$$y = -a\ln\frac{x}{a+\sqrt{a^{2}-x^{2}}}-\sqrt{a^{2}-x^{2}}+C = a\ln\frac{a+\sqrt{a^{2}-x^{2}}}{x}-\sqrt{a^{2}-x^{2}}+C.$$

The condition $y(a) = 0$ gives $C = 0$ because both the logarithm and the square root vanish at $x = a$. Therefore

$$\boxed{y = a\ln\frac{a+\sqrt{a^{2}-x^{2}}}{x}-\sqrt{a^{2}-x^{2}} = a\operatorname{arcosh}\frac{a}{x}-\sqrt{a^{2}-x^{2}}, \quad 0 < x \le a}.$$
