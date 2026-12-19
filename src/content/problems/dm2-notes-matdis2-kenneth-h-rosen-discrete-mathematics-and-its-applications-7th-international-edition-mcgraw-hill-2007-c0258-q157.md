---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q157"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 7
question_label: "7"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 305)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

7. Show that if $a$ and $m$ are relatively prime positive integers, then the inverse of $a$ modulo $m$ is unique modulo $m$. [Hint: Assume that there are two solutions $b$ and $c$ of the congruence $ax \equiv 1 \pmod m$. Use Theorem 7 of Section 4.3 to show that $b \equiv c \pmod m$.]

## Hint

If $ab \equiv ac \equiv 1$, cancel $a$ because $\gcd(a, m) = 1$.

## Solution

Suppose $ab \equiv 1 \pmod m$ and $ac \equiv 1 \pmod m$. Then $ab \equiv ac \pmod m$, that is, $a(b - c) \equiv 0 \pmod m$, or $m \mid a(b-c)$.

Since $\gcd(a, m) = 1$, Theorem 7 of Section 4.3 (cancellation of a factor relatively prime to the modulus) gives $m \mid (b - c)$, that is, $b \equiv c \pmod m$. Hence the inverse is unique modulo $m$.
