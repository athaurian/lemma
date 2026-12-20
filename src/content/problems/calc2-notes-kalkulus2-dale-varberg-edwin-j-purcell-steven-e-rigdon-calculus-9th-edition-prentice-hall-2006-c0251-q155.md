---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q155"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.5 - The Mean Value Theorem for Integrals and the Use of Symmetry"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 49
question_label: "4.5 Exercise 49"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q155.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 259)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $f$ is periodic with period $p$, then
$$\int_a^{a+p}f(x)\,dx = \int_0^p f(x)\,dx.$$
Convince yourself that this is true by drawing a picture and then use the result to calculate
$$\int_1^{1+\pi}|\sin x|\,dx.$$

## Hint

Shifting the interval by a whole period does not change the area under a periodic curve; $|\sin x|$ has period $\pi$.

## Solution

**Why the identity holds.** Let $F(t) = \int_t^{t+p}f(x)\,dx$. By the Second Fundamental Theorem, $F'(t) = f(t+p)-f(t) = 0$ because $f$ has period $p$. Hence $F$ is constant, and $F(a) = F(0) = \int_0^p f$.

**The calculation.** $|\sin x|$ has period $p = \pi$, so with $a = 1$:
$$\int_1^{1+\pi}|\sin x|\,dx = \int_0^{\pi}|\sin x|\,dx = \int_0^{\pi}\sin x\,dx = \boxed{2}.$$
