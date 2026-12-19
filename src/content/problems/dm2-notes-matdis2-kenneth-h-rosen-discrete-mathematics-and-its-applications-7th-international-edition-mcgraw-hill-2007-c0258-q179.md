---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q179"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 29
question_label: "29"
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

29. Let $m_1, m_2, \ldots, m_n$ be pairwise relatively prime integers greater than or equal to 2. Show that if $a \equiv b \pmod{m_i}$ for $i = 1, 2, \ldots, n$, then $a \equiv b \pmod m$, where $m = m_1 m_2 \cdots m_n$. (This result will be used in Exercise 30 to prove the Chinese remainder theorem. Consequently, do not use the Chinese remainder theorem to prove it.)

## Hint

Induct on $n$: if $x \mid (a-b)$, $y \mid (a-b)$ and $\gcd(x, y) = 1$, then $xy \mid (a-b)$.

## Solution

We show by induction on $n$ that if pairwise coprime $m_1, \ldots, m_n$ each divide $N$, then their product divides $N$. For $n = 1$ this is trivial. Suppose it holds for $n - 1$, and let $M = m_1 \cdots m_{n-1}$, so $M \mid N$ and $m_n \mid N$. Since $\gcd(M, m_n) = 1$, there are integers $s, t$ with $sM + t m_n = 1$. Then
$$N = N(sM + t m_n) = s(NM) + t(N m_n),$$
and both $NM$ and $N m_n$ are divisible by $M m_n$ (as $m_n \mid N$ and $M \mid N$), hence $M m_n \mid N$.

Applying this to $N = a - b$: each $m_i \mid (a - b)$, hence $m = m_1 \cdots m_n \mid (a - b)$, that is, $a \equiv b \pmod m$.
