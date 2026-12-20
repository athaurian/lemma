---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q339"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 39
question_label: "7.5 Exercise 39"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q339.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 419)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 1-40, use the method of partial fraction decomposition to perform the required integration.*

$$\int_0^{\pi/4} \frac{\cos\theta}{(1-\sin^2\theta)(\sin^2\theta+1)^2} \, d\theta$$

## Hint

Let $u=\sin\theta$, then decompose $\frac{1}{(1-u^2)(u^2+1)^2}$ over $1-u$, $1+u$ and $u^2+1$.

## Solution

Substitute $u=\sin\theta$, $du=\cos\theta\,d\theta$. When $\theta=0$, $u=0$, and when $\theta=\frac{\pi}{4}$, $u=\frac{\sqrt2}{2}$:

$$\int_0^{\sqrt2/2} \frac{du}{(1-u^2)(u^2+1)^2}.$$

Since $1-u^2 = (1-u)(1+u)$, the decomposition is

$$\frac{1}{(1-u^2)(u^2+1)^2} = \frac{1}{8(u+1)} - \frac{1}{8(u-1)} + \frac{1}{4(u^2+1)} + \frac{1}{2(u^2+1)^2}.$$

Integrating, using $\int\frac{du}{(u^2+1)^2} = \frac{u}{2(u^2+1)} + \frac{1}{2}\arctan u$:

$$\frac{1}{8}\ln|u+1| - \frac{1}{8}\ln|u-1| + \frac{1}{2}\arctan u + \frac{u}{4(u^2+1)}.$$

At $u=\frac{\sqrt2}{2}$ (so $u^2=\frac{1}{2}$) this equals $\frac{1}{2}\arctan\frac{\sqrt2}{2} + \frac{\sqrt2}{12} + \frac{1}{8}\ln(3+2\sqrt2)$, since $\frac{1+\sqrt2/2}{1-\sqrt2/2} = 3+2\sqrt2$. At $u=0$ it equals $0$. Hence

$$\int_0^{\pi/4} \frac{\cos\theta}{(1-\sin^2\theta)(\sin^2\theta+1)^2} \, d\theta = \frac{1}{2}\arctan\frac{\sqrt2}{2} + \frac{\sqrt2}{12} + \frac{1}{8}\ln(3+2\sqrt2)$$

$$\boxed{\frac{1}{2}\arctan\frac{\sqrt2}{2} + \frac{\sqrt2}{12} + \frac{1}{8}\ln(3+2\sqrt2)}$$
