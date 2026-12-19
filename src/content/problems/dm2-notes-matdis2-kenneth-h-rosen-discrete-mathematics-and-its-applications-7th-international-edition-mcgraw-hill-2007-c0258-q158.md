---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q158"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 8
question_label: "8"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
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

8. Show that an inverse of $a$ modulo $m$, where $a$ is an integer and $m > 2$ is a positive integer, does not exist if $\gcd(a, m) > 1$.

## Hint

An inverse $b$ would give $ab \equiv 1 \pmod m$, so $\gcd(a, m)$ would divide 1.

## Solution

Suppose $b$ is an inverse, so $ab \equiv 1 \pmod m$, that is, $ab = 1 + km$ for some integer $k$. Let $d = \gcd(a, m) > 1$. Then $d \mid a$ and $d \mid m$, hence $d \mid (ab - km) = 1$, which is impossible for $d > 1$. Therefore no inverse exists.
