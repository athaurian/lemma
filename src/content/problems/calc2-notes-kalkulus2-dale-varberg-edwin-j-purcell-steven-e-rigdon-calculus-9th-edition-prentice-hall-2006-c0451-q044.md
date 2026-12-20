---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q044"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 32
question_label: "8.4 Exercise 32"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q044.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 454)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-32, evaluate each improper integral or show that it diverges.

$$\int_{c}^{2c} \frac{x\,dx}{\sqrt{x^2+xc-2c^2}},\quad c>0$$

## Hint

Complete the square: $x^2+xc-2c^2 = (x+c/2)^2 - 9c^2/4$, then integrate $u/\sqrt{u^2-a^2}$.

## Solution

Assume $c > 0$. Write $x^2+xc-2c^2 = \left(x+\frac{c}{2}\right)^2 - \frac{9c^2}{4}$, and set $u = x+\frac{c}{2}$, $a = \frac{3c}{2}$. Then $x = u - \frac{c}{2}$ and

$$\int \frac{x\,dx}{\sqrt{x^2+xc-2c^2}} = \int \frac{u\,du}{\sqrt{u^2-a^2}} - \frac{c}{2}\int \frac{du}{\sqrt{u^2-a^2}} = \sqrt{u^2-a^2} - \frac{c}{2}\ln\left|u+\sqrt{u^2-a^2}\right|.$$

As $x$ runs from $c$ to $2c$, $u$ runs from $\frac{3c}{2}$ to $\frac{5c}{2}$. At $x=2c$: $\sqrt{u^2-a^2} = 2c$ and the logarithm is $\ln\frac{9c}{2}$. At $x=c$: $\sqrt{u^2-a^2} = 0$ and the logarithm is $\ln\frac{3c}{2}$. Therefore

$$\int_{c}^{2c} \frac{x\,dx}{\sqrt{x^2+xc-2c^2}} = 2c - \frac{c}{2}\left(\ln\frac{9c}{2} - \ln\frac{3c}{2}\right) = 2c - \frac{c}{2}\ln 3.$$

The integral converges to $c\left(2 - \frac{\ln 3}{2}\right)$.