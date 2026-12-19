---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q206"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 56
question_label: "56"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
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

56. Let $p$ be an odd prime and $r$ a primitive root of $p$. Show that if $a$ and $b$ are positive integers in $Z_p$, then $\log_r(ab) \equiv \log_r a + \log_r b \pmod{p - 1}$.

## Hint

Raise $r$ to both sides and use that the order of $r$ is $p - 1$.

## Solution

Let $e_a = \log_r a$, $e_b = \log_r b$, so $r^{e_a} \equiv a$ and $r^{e_b} \equiv b \pmod p$. Then
$$r^{e_a + e_b} \equiv ab \pmod p.$$
By definition, $e_{ab} = \log_r(ab)$ satisfies $r^{e_{ab}} \equiv ab \pmod p$ with $0 \le e_{ab} \le p - 2$. Hence
$$r^{e_a + e_b - e_{ab}} \equiv 1 \pmod p.$$
Since $r$ is a primitive root, its order is $p - 1$, so $p - 1$ divides $e_a + e_b - e_{ab}$, that is,
$$\log_r(ab) \equiv \log_r a + \log_r b \pmod{p-1}.$$
