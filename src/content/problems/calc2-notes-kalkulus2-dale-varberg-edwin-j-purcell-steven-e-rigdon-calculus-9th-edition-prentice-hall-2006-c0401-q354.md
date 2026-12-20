---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q354"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 54
question_label: "7.5 Exercise 54"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q354.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 420)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Evaluate

$$\int_{\pi/6}^{\pi/2} \frac{\cos x}{\sin x(\sin^2 x+1)^2} \, dx$$

## Hint

Let $u=\sin x$; the limits become $\frac{1}{2}$ and $1$, and the integrand becomes $\frac{1}{u(u^2+1)^2}$.

## Solution

Substitute $u=\sin x$, $du=\cos x\,dx$. When $x=\frac{\pi}{6}$, $u=\frac{1}{2}$; when $x=\frac{\pi}{2}$, $u=1$:

$$\int_{\pi/6}^{\pi/2} \frac{\cos x}{\sin x(\sin^2 x+1)^2} \, dx = \int_{1/2}^{1} \frac{du}{u(u^2+1)^2}.$$

Decompose:

$$\frac{1}{u(u^2+1)^2} = \frac{1}{u} - \frac{u}{u^2+1} - \frac{u}{(u^2+1)^2}.$$

Then

$$\int \frac{du}{u(u^2+1)^2} = \ln|u| - \frac{1}{2}\ln(u^2+1) + \frac{1}{2(u^2+1)}.$$

Evaluate from $\frac{1}{2}$ to $1$:

$$\left(0-\frac{1}{2}\ln 2+\frac{1}{4}\right) - \left(-\ln 2-\frac{1}{2}\ln\frac{5}{4}+\frac{2}{5}\right) = \frac{1}{2}\ln 2+\frac{1}{2}\ln\frac{5}{4}-\frac{3}{20} = \frac{1}{2}\ln\frac{5}{2}-\frac{3}{20}.$$

$$\boxed{\ln\frac{\sqrt{10}}{2} - \frac{3}{20}}$$
