---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q168"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 18
question_label: "18"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 306)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

18. a) Generalize the result in part (a) of Exercise 16; that is, show that if $p$ is a prime, the positive integers less than $p$, except 1 and $p - 1$, can be split into $(p - 3)/2$ pairs of integers such that each pair consists of integers that are inverses of each other. [Hint: Use the result of Exercise 17.]

b) From part (a) conclude that $(p - 1)! \equiv -1 \pmod p$ whenever $p$ is prime. This result is known as Wilson's theorem.

c) What can we conclude if $n$ is a positive integer such that $(n - 1)! \not\equiv -1 \pmod n$?

## Hint

The self-inverse elements modulo $p$ are exactly $1$ and $p-1$, so every other element pairs with a different inverse.

## Solution

a) For each $a \in \{2, \ldots, p-2\}$, the inverse $a^{-1}$ modulo $p$ exists since $\gcd(a, p) = 1$, and it also lies in $\{2, \ldots, p-2\}$ unless $a \equiv \pm 1 \pmod p$. By Exercise 17, $a \equiv a^{-1}$ if and only if $a^2 \equiv 1$, that is, $a \equiv 1$ or $a \equiv p-1$. Hence the $p - 3$ elements $2, \ldots, p-2$ split into $(p-3)/2$ pairs $\{a, a^{-1}\}$ with $a \neq a^{-1}$.

b) Each pair has product $\equiv 1$, hence
$$(p-1)! = 1 \cdot (p-1) \cdot \prod_{\text{pairs}} (a \cdot a^{-1}) \equiv 1 \cdot (-1) \cdot 1^{(p-3)/2} = -1 \pmod p.$$

c) If $(n-1)! \not\equiv -1 \pmod n$, then $n$ cannot be prime (for $n \ge 2$), by Wilson's theorem. The contrapositive says such an $n$ is composite. For $n = 1$, $(n-1)! = 0! = 1 \not\equiv -1 \pmod 1$ trivially, so the statement is about $n \ge 2$.
