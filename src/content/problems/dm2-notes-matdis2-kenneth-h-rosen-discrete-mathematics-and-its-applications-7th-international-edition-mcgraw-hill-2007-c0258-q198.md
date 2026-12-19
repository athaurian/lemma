---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q198"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 48
question_label: "48"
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

48. Show that if $n = p_1 p_2 \cdots p_k$, where $p_1, p_2, \ldots, p_k$ are distinct primes that satisfy $p_j - 1 \mid n - 1$ for $j = 1, 2, \ldots, k$, then $n$ is a Carmichael number.

## Hint

For each prime factor use Fermat, then combine with the Chinese remainder theorem.

## Solution

The number $n$ is composite since $k \ge 2$ (a product of at least two distinct primes).

Let $a$ be relatively prime to $n$. Then $p_j \nmid a$ for every $j$. By Fermat's little theorem,
$$a^{p_j - 1} \equiv 1 \pmod{p_j}.$$
Since $p_j - 1 \mid n - 1$, write $n - 1 = (p_j - 1) q_j$. Then
$$a^{n-1} = (a^{p_j-1})^{q_j} \equiv 1 \pmod{p_j}$$
for every $j$. The primes $p_j$ are distinct, hence pairwise relatively prime, and their product $n$ divides $a^{n-1} - 1$ (Exercise 29). Therefore $a^{n-1} \equiv 1 \pmod n$ for every $a$ relatively prime to $n$, so $n$ is a Carmichael number.
