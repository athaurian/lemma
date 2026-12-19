---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q180"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 30
question_label: "30"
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

30. Complete the proof of the Chinese remainder theorem by showing that the simultaneous solution of a system of linear congruences modulo pairwise relatively prime moduli is unique modulo the product of these moduli. [Hint: Assume that $x$ and $y$ are two simultaneous solutions. Show that $m_i \mid x - y$ for all $i$. Using Exercise 29, conclude that $m = m_1 m_2 \cdots m_n \mid x - y$.]

## Hint

Both $x$ and $y$ satisfy the same residue $r_i$ modulo each $m_i$.

## Solution

Let $x$ and $y$ both satisfy $z \equiv r_i \pmod{m_i}$ for every $i$. Then $x \equiv r_i \equiv y \pmod{m_i}$, hence $m_i \mid (x - y)$ for all $i$.

By Exercise 29, since the $m_i$ are pairwise relatively prime, $m = m_1 \cdots m_n \mid (x - y)$, that is, $x \equiv y \pmod m$. Hence the solution is unique modulo $m$.
