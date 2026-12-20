---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q045"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 33
question_label: "8.4 Exercise 33"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 454)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

It is often possible to change an improper integral into a proper one by using integration by parts. Consider $\lim_{c \to 0^+} \int_c^1 \frac{dx}{\sqrt{x}(1+x)}$. Use integration by parts on the interval $[c,1]$ where $0 < c < 1$ to show that

$$\int_c^1 \frac{dx}{\sqrt{x}(1+x)} = 1 - \frac{2\sqrt{c}}{c+1} + 2\int_c^1 \frac{\sqrt{x}\,dx}{(1+x)^2}$$

and thus conclude that upon taking the limit as $c \to 0$ an improper integral can be turned into a proper integral.

## Hint

Integration by parts with $u = 1/(1+x)$ and $dv = x^{-1/2}dx$.

## Solution

Take $u = \frac{1}{1+x}$ and $dv = x^{-1/2}\,dx$. Then $du = -\frac{dx}{(1+x)^2}$ and $v = 2\sqrt{x}$, so integration by parts gives

$$\int_c^1 \frac{dx}{\sqrt{x}(1+x)} = \left[\frac{2\sqrt{x}}{1+x}\right]_c^1 + 2\int_c^1 \frac{\sqrt{x}\,dx}{(1+x)^2} = 1 - \frac{2\sqrt{c}}{1+c} + 2\int_c^1 \frac{\sqrt{x}\,dx}{(1+x)^2}.$$

As $c \to 0^+$, the term $\frac{2\sqrt{c}}{1+c} \to 0$, and the integrand $\frac{\sqrt{x}}{(1+x)^2}$ is continuous and bounded on $[0,1]$ (indeed $\le 1$). Hence

$$\lim_{c \to 0^+}\int_c^1 \frac{dx}{\sqrt{x}(1+x)} = 1 + 2\int_0^1 \frac{\sqrt{x}\,dx}{(1+x)^2},$$

which is an ordinary proper integral. The improper integral has been turned into a proper one.