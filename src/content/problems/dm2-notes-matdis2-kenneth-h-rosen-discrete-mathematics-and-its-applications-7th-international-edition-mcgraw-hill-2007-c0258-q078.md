---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q078"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.2 Exercises (Integer Representations and Algorithms)"
paper_slug: "rosen-dm-7e-s4.2"
question_number: 31
question_label: "31"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 277)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

31. Show that a positive integer is divisible by 3 if and only if the sum of its decimal digits is divisible by 3.

## Hint

Use $10 \equiv 1 \pmod 3$.

## Solution

Let $n = a_k 10^k + \cdots + a_1 10 + a_0$ be the decimal expansion. Since $10 \equiv 1 \pmod 3$, also $10^i \equiv 1 \pmod 3$ for every $i$, hence
$$n \equiv a_k + \cdots + a_1 + a_0 \pmod 3.$$
Therefore $n \equiv 0 \pmod 3$ exactly when the digit sum is $\equiv 0 \pmod 3$, that is, $3 \mid n$ if and only if 3 divides the digit sum.
