---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q364"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.6"
paper_slug: "varberg-calculus-9e-ps06"
question_number: 35
question_label: "35"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 49)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that the operation of composition of functions is associative, that is, $f_1 \circ (f_2 \circ f_3) = (f_1 \circ f_2) \circ f_3$.

## Hint

Two functions are equal when they have the same value at every point. Apply the definition $(f \circ g)(x) = f(g(x))$ repeatedly to both sides.

## Solution

Let $x$ lie in the common domain (where all the necessary compositions are defined).

Left side:
$$\left(f_1 \circ (f_2 \circ f_3)\right)(x) = f_1\left((f_2 \circ f_3)(x)\right) = f_1\left(f_2(f_3(x))\right).$$

Right side:
$$\left((f_1 \circ f_2) \circ f_3\right)(x) = (f_1 \circ f_2)(f_3(x)) = f_1\left(f_2(f_3(x))\right).$$

Both sides equal $f_1(f_2(f_3(x)))$ for every $x$ in the common domain, so the two compositions are the same function.
