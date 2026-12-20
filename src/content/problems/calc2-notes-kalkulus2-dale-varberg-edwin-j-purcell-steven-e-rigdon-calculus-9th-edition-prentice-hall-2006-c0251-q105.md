---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q105"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 77
question_label: "4.4 Exercise 77"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 252)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that $f$ is continuous on $[a, b]$.

(a) Let $G(x) = \int_a^x f(t)\,dt$. Show that $G$ is continuous on $[a, b]$.

(b) Let $F(x)$ be any antiderivative of $f$ on $[a, b]$. Show that $F$ is continuous on $[a, b]$.

## Hint

For (a), bound $|G(x + h) - G(x)| = \left|\int_x^{x+h} f\right|$ by $M|h|$, where $M$ bounds $|f|$ on $[a,b]$. For (b), an antiderivative is differentiable.

## Solution

**(a)** Since $f$ is continuous on the closed interval $[a,b]$, it is bounded there: $|f(t)| \le M$ for some $M$ and all $t$. For $x$ and $x + h$ in $[a,b]$,
$$|G(x+h) - G(x)| = \left|\int_x^{x+h} f(t)\,dt\right| \le \left|\int_x^{x+h} |f(t)|\,dt\right| \le M|h|.$$
As $h \to 0$ this tends to $0$, so $G$ is continuous at every $x$ in $[a,b]$ (in fact $G$ is Lipschitz).

**(b)** $F$ is an antiderivative of $f$, so $F$ is differentiable on $[a,b]$ with $F' = f$. Differentiability implies continuity, so $F$ is continuous on $[a,b]$.
