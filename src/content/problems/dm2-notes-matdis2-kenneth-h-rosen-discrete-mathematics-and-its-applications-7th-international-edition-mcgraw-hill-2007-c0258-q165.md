---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q165"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 15
question_label: "15"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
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

15. Show that if $m$ is an integer greater than 1 and $ac \equiv bc \pmod m$, then $a \equiv b \pmod{m/\gcd(c, m)}$.

## Hint

Write $m = d m'$ and $c = d c'$ with $d = \gcd(c, m)$ and $\gcd(c', m') = 1$, then cancel $c'$.

## Solution

From $ac \equiv bc \pmod m$ we have $m \mid c(a - b)$, say $c(a - b) = km$.

Let $d = \gcd(c, m)$, and write $c = d c'$ and $m = d m'$, where $\gcd(c', m') = 1$. Then
$$d c' (a - b) = k d m',$$
and dividing by $d$ gives $c'(a - b) = k m'$, hence $m' \mid c'(a - b)$.

Since $\gcd(c', m') = 1$, Theorem 7 of Section 4.3 gives $m' \mid (a - b)$, that is,
$$a \equiv b \pmod{m'}, \quad m' = \frac{m}{\gcd(c, m)}.$$
