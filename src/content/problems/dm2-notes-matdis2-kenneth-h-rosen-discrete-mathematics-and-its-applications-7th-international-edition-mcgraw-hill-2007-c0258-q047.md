---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q047"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.1 Exercises (Divisibility and Modular Arithmetic)"
paper_slug: "rosen-dm-7e-s4.1"
question_number: 47
question_label: "47"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 266)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

47. Determine whether each of the functions $f(a) = a \operatorname{div} d$ and $g(a) = a \bmod d$, where $d$ is a fixed positive integer, from the set of integers to the set of integers, is one-to-one, and determine whether each of these functions is onto.

## Hint

Recall $a = d(a \operatorname{div} d) + (a \bmod d)$ with $0 \le a \bmod d < d$. Test $d = 1$ separately.

## Solution

For $d = 1$: $f(a) = a \operatorname{div} 1 = a$ is one-to-one and onto, while $g(a) = a \bmod 1 = 0$ is neither one-to-one nor onto.

For $d \ge 2$:

$f$ is not one-to-one, since $f(0) = f(1) = 0$. It is onto: for any integer $q$, $f(qd) = q$.

$g$ is not one-to-one, since $g(0) = g(d) = 0$. It is not onto: the values of $g$ lie in $\{0, 1, \ldots, d-1\}$, which omits $d$ (and every integer $\ge d$ or negative).
