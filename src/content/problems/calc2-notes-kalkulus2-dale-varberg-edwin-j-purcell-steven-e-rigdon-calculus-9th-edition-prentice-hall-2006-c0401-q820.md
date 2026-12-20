---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q820"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 20
question_label: "8.2 Exercise 20"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q820.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 441)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*Find each limit in Problems 1-40. Be sure you have an indeterminate form before applying l'Hôpital's Rule.*

$$\lim_{x \to (\pi/2)^-} (\cos 2x)^{x - \pi/2}$$

## Hint

Near $\pi/2$ the base $\cos 2x$ is negative, so a real power is defined only for special exponents. Check what happens along exponents $x - \pi/2$ that are rational with odd denominator.

## Solution

For $x$ near $\pi/2$ (with $x \neq \pi/2$), $2x$ lies near $\pi$, so $\cos 2x < 0$. For a negative base $a$ and a real exponent $b$, the power $a^b$ is a real number only when $b$ is rational with odd denominator (in lowest terms).

Put $u = x - \pi/2 \to 0^-$ and $b = u = p/q$ with $q$ odd. Then

$$(\cos 2x)^{b} = (-\cos 2u)^{p/q} = (-1)^p \left|\cos 2u\right|^{p/q}$$

Take $u = -\dfrac{1}{2m+1}$ (so $p = -1$, $q = 2m+1$ odd). Then $(-1)^p = -1$ and $|\cos 2u| \to 1$, so the values tend to $-1$.

Take $u = -\dfrac{2}{2m+1}$ (so $p = -2$ is even). Then $(-1)^p = +1$ and the values tend to $+1$.

Since both $-1$ and $+1$ are approached along sequences $x \to (\pi/2)^-$, the limit does not exist. (For irrational exponents the power is not real, and the principal complex value tends to $1$.)

$$\boxed{\text{Does not exist}}$$
