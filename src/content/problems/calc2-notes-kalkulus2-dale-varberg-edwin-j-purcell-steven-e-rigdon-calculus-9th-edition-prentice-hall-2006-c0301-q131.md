---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q131"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.6, Problem Set 5.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps56"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q131.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 324)"
rubric_files: []
has_diagram: false
---

## Problem

Let $f$ be a nonnegative continuous function on $[0, 1]$.

(a) Show that $\int_0^\pi xf(\sin x)\,dx = (\pi/2)\int_0^\pi f(\sin x)\,dx$.

(b) Use part (a) to evaluate $\int_0^\pi x\sin x\cos^4 x\,dx$.

## Hint

For (a) substitute $u = \pi - x$ and note that $\sin(\pi - u) = \sin u$. For (b) take $f(u) = u(1 - u^2)^2$.

## Solution

**(a)** Let

$$I = \int_0^\pi x\,f(\sin x)\,dx.$$

Substitute $u = \pi - x$, so $dx = -du$, $x = \pi - u$, and $\sin x = \sin(\pi - u) = \sin u$. As $x$ runs from $0$ to $\pi$, $u$ runs from $\pi$ to $0$:

$$I = \int_\pi^0 (\pi - u)f(\sin u)(-du) = \int_0^\pi (\pi - u)f(\sin u)\,du = \pi\int_0^\pi f(\sin u)\,du - I.$$

Therefore $2I = \pi\int_0^\pi f(\sin x)\,dx$, that is

$$I = \frac{\pi}{2}\int_0^\pi f(\sin x)\,dx.$$

**(b)** Take $f(u) = u(1 - u^2)^2$, which is nonnegative on $[0,1]$. Then

$$f(\sin x) = \sin x\left(1 - \sin^2 x\right)^2 = \sin x\cos^4 x,$$

so part (a) gives

$$\int_0^\pi x\sin x\cos^4 x\,dx = \frac{\pi}{2}\int_0^\pi \sin x\cos^4 x\,dx.$$

Now

$$\int_0^\pi \sin x\cos^4 x\,dx = \left[-\frac{\cos^5 x}{5}\right]_0^\pi = \frac{1}{5} + \frac{1}{5} = \frac{2}{5}.$$

Hence

$$\int_0^\pi x\sin x\cos^4 x\,dx = \frac{\pi}{2}\cdot\frac{2}{5} = \frac{\pi}{5}.$$

$$\boxed{\frac{\pi}{5}}$$
