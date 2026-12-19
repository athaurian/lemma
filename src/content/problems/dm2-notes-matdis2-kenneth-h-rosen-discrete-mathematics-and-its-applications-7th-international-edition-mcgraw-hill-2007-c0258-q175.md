---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q175"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 25
question_label: "25"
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

25. Write out in pseudocode an algorithm for solving a simultaneous system of linear congruences based on the construction in the proof of the Chinese remainder theorem.

## Hint

Compute the product $m$, the cofactors $M_i = m/m_i$, and each inverse $y_i$ of $M_i$ modulo $m_i$, then combine.

## Solution

    procedure CRT(r_1..r_n: residues, m_1..m_n: pairwise relatively prime moduli)
      m := m_1 * m_2 * ... * m_n
      x := 0
      for i := 1 to n
        M_i := m div m_i
        y_i := inverse of M_i modulo m_i     (extended Euclidean algorithm)
        x := x + r_i * M_i * y_i
      return x mod m

The sum is congruent to $r_i$ modulo $m_i$: every term $r_j M_j y_j$ for $j \neq i$ is a multiple of $m_i$ (because $m_i \mid M_j$), while $r_i M_i y_i \equiv r_i \pmod{m_i}$ since $M_i y_i \equiv 1$. Hence $x \equiv r_i \pmod{m_i}$ for every $i$, and $x \bmod m$ is the unique solution modulo $m$.
