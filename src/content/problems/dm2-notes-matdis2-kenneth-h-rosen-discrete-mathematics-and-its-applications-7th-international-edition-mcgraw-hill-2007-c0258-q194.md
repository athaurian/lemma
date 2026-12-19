---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q194"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 44
question_label: "44"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 307)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

44. Show that if $n$ is prime and $b$ is a positive integer with $n \nmid b$, then $n$ passes Miller's test to the base $b$.

## Hint

Write $n - 1 = 2^s t$ with $t$ odd and examine the sequence $b^t, b^{2t}, \ldots, b^{2^s t} \equiv 1$.

## Solution

Let $n = p$ be prime, $p \nmid b$, and $p - 1 = 2^s t$ with $t$ odd. By Fermat, $b^{p-1} = b^{2^s t} \equiv 1 \pmod p$.

If $b^t \equiv 1 \pmod p$, the first condition of Miller's test holds. Otherwise, let $j \ge 1$ be the smallest index with $b^{2^j t} \equiv 1 \pmod p$ (the index $j = s$ works by Fermat). Then $y = b^{2^{j-1}t}$ satisfies $y^2 \equiv 1 \pmod p$ but $y \not\equiv 1 \pmod p$. Since $p$ is prime, $y \equiv -1 \pmod p$ (Exercise 17), and $0 \le j - 1 \le s - 1$, so the second condition of Miller's test holds.

Hence $p$ passes Miller's test to every base $b$ with $p \nmid b$.
