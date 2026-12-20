---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q231"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 31
question_label: "7.4 Exercise 31"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q231.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 412)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find $\displaystyle\int\frac{\sqrt{4-x^{2}}}{x}\,dx$ by

(a) the substitution $u = \sqrt{4-x^{2}}$ and

(b) a trigonometric substitution. Then reconcile your answers.

*Hint:* $\displaystyle\int\csc x\,dx = \ln\left|\csc x-\cot x\right|+C$.

## Hint

For (a), note that $x\,dx = -u\,du$ and $x^{2} = 4-u^{2}$. For (b), set $x = 2\sin\theta$.

## Solution

(a) Let $u = \sqrt{4-x^{2}}$. Then $u^{2} = 4-x^{2}$, so $x^{2} = 4-u^{2}$ and $x\,dx = -u\,du$. Hence

$$\int\frac{\sqrt{4-x^{2}}}{x}\,dx = \int\frac{u}{x}\cdot\frac{-u\,du}{x} = \int\frac{-u^{2}}{4-u^{2}}\,du = \int\frac{u^{2}}{u^{2}-4}\,du.$$

Since $\frac{u^{2}}{u^{2}-4} = 1+\frac{4}{u^{2}-4}$ and $\int\frac{4\,du}{u^{2}-4} = \ln\left|\frac{u-2}{u+2}\right|$,

$$\int\frac{\sqrt{4-x^{2}}}{x}\,dx = u+\ln\left|\frac{u-2}{u+2}\right|+C = \sqrt{4-x^{2}}+\ln\left|\frac{\sqrt{4-x^{2}}-2}{\sqrt{4-x^{2}}+2}\right|+C.$$

(b) Let $x = 2\sin\theta$. Then $dx = 2\cos\theta\,d\theta$, $\sqrt{4-x^{2}} = 2\cos\theta$, and

$$\int\frac{\sqrt{4-x^{2}}}{x}\,dx = \int\frac{2\cos\theta\cdot 2\cos\theta}{2\sin\theta}\,d\theta = 2\int\frac{\cos^{2}\theta}{\sin\theta}\,d\theta = 2\int\left(\csc\theta-\sin\theta\right)d\theta.$$

Using the printed hint,

$$= 2\ln\left|\csc\theta-\cot\theta\right|+2\cos\theta+C'.$$

Now $\csc\theta = 2/x$, $\cot\theta = \sqrt{4-x^{2}}/x$, and $\cos\theta = \sqrt{4-x^{2}}/2$, so

$$\int\frac{\sqrt{4-x^{2}}}{x}\,dx = 2\ln\left|\frac{2-\sqrt{4-x^{2}}}{x}\right|+\sqrt{4-x^{2}}+C'.$$

Reconciliation. Write $u = \sqrt{4-x^{2}}$. Then $2-u = x^{2}/(2+u)$ and $4-u^{2} = x^{2}$, so

$$\ln\left|\frac{u-2}{u+2}\right| = \ln(2-u)-\ln(2+u) = 2\ln|x|-2\ln(2+u),$$

while

$$2\ln\left|\frac{2-u}{x}\right| = 2\ln(2-u)-2\ln|x| = 2\ln|x|-2\ln(2+u).$$

The two antiderivatives are identical, and the constants differ only by the fixed number absorbed into $C$. Both forms are summarized by

$$\boxed{\int\frac{\sqrt{4-x^{2}}}{x}\,dx = \sqrt{4-x^{2}}+2\ln\left|\frac{2-\sqrt{4-x^{2}}}{x}\right|+C}.$$
