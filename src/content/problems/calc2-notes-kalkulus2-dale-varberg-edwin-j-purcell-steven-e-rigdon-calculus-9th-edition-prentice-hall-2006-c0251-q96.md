---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q96"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 68
question_label: "4.4 Exercise 68"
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

Prove the Second Fundamental Theorem of Calculus following the method suggested in Example 6 of Section 4.3.

## Hint

Define $G(x) = \int_a^x f(t)\,dt$. By the First Fundamental Theorem $G' = f$, so $G$ and any antiderivative $F$ differ by a constant. Evaluate that constant at $x = a$.

## Solution

**Theorem (Second Fundamental Theorem of Calculus).** If $f$ is continuous on $[a,b]$ and $F$ is any antiderivative of $f$ there, then $\int_a^b f(x)\,dx = F(b) - F(a)$.

**Proof.** Define
$$G(x) = \int_a^x f(t)\,dt, \qquad x \in [a,b].$$
By the First Fundamental Theorem of Calculus, $G'(x) = f(x)$ for all $x$ in $(a,b)$. Since $F$ is also an antiderivative of $f$, $F' = G'$ on $(a,b)$, and two functions with the same derivative differ by a constant:
$$F(x) = G(x) + C.$$
Setting $x = a$ and using $G(a) = \int_a^a f = 0$ gives $F(a) = C$, hence $F(x) - F(a) = G(x)$ for all $x$ in $[a,b]$. Taking $x = b$,
$$F(b) - F(a) = G(b) = \int_a^b f(t)\,dt. \qquad \blacksquare$$
